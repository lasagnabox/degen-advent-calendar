import { games } from './games.js';

const TIMEOUT = 10000;

async function fetchWithTimeout(url, timeout = TIMEOUT) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Cookie': 'birthtime=0; wants_mature_content=1; lastagecheckage=1-January-1990'
      }
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

async function verifyGame(game) {
  const storeUrl = `https://store.steampowered.com/app/${game.appId}/`;
  const headerUrl = `https://cdn.cloudflare.steamstatic.com/steam/apps/${game.appId}/header.jpg`;
  const apiUrl = `https://store.steampowered.com/api/appdetails?appids=${game.appId}`;
  
  const results = {
    day: game.day,
    name: game.name,
    appId: game.appId,
    storeOk: false,
    headerOk: false,
    errors: []
  };

  try {
    const storeResponse = await fetchWithTimeout(storeUrl);
    if (storeResponse.ok) {
      const html = await storeResponse.text();
      
      const isRedirect = storeResponse.url !== storeUrl && !storeResponse.url.includes(game.appId);
      
      if (isRedirect) {
        results.errors.push(`Store URL redirected to: ${storeResponse.url}`);
      } else {
        const titleTagMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        const pageTitle = titleTagMatch ? titleTagMatch[1] : '';
        
        const isAgeCheck = pageTitle.includes('Steam Age Check') || html.includes('please enter your birth date');
        const isSignIn = pageTitle.includes('Sign In') || html.includes('login');
        const hasGameContent = html.includes(`"appid":${game.appId}`) || 
                              html.includes(`app/${game.appId}`) ||
                              pageTitle.toLowerCase().includes(game.name.toLowerCase().split(/[\s:-]+/)[0]);
        
        if ((isAgeCheck || isSignIn) && hasGameContent) {
          results.storeOk = true;
        } else if (hasGameContent) {
          results.storeOk = true;
        } else if (isSignIn) {
          try {
            const apiResponse = await fetchWithTimeout(apiUrl);
            if (apiResponse.ok) {
              const apiData = await apiResponse.json();
              if (apiData[game.appId]?.success && apiData[game.appId]?.data?.name) {
                results.storeOk = true;
              } else {
                results.errors.push(`API verification failed for Adult Only app`);
              }
            } else {
              results.errors.push(`Could not verify via API (${apiResponse.status})`);
            }
          } catch (apiError) {
            results.errors.push(`API verification failed: ${apiError.message}`);
          }
        } else {
          results.errors.push(`Could not verify game on page. Title: "${pageTitle}"`);
        }
      }
    } else {
      results.errors.push(`Store URL returned ${storeResponse.status}`);
    }
  } catch (error) {
    results.errors.push(`Store URL failed: ${error.message}`);
  }

  try {
    const headerResponse = await fetchWithTimeout(headerUrl);
    if (headerResponse.ok) {
      const contentType = headerResponse.headers.get('content-type') || '';
      if (contentType.startsWith('image/')) {
        results.headerOk = true;
      } else {
        results.errors.push(`Header URL returned non-image content-type: ${contentType}`);
      }
    } else {
      try {
        const apiResponse = await fetchWithTimeout(apiUrl);
        if (apiResponse.ok) {
          const apiData = await apiResponse.json();
          const headerImage = apiData[game.appId]?.data?.header_image;
          if (headerImage) {
            const altHeaderResponse = await fetchWithTimeout(headerImage);
            if (altHeaderResponse.ok) {
              const contentType = altHeaderResponse.headers.get('content-type') || '';
              if (contentType.startsWith('image/')) {
                results.headerOk = true;
                results.usedApiHeader = true;
              } else {
                results.errors.push(`API header returned non-image content-type: ${contentType}`);
              }
            } else {
              results.errors.push(`API header image returned ${altHeaderResponse.status}`);
            }
          } else {
            results.errors.push(`No header_image found in API response`);
          }
        } else {
          results.errors.push(`Header image returned ${headerResponse.status}, API fallback failed`);
        }
      } catch (apiError) {
        results.errors.push(`Header image returned ${headerResponse.status}, API fallback failed: ${apiError.message}`);
      }
    }
  } catch (error) {
    results.errors.push(`Header image failed: ${error.message}`);
  }

  return results;
}

async function verifyAllGames() {
  console.log('🔍 Verifying all 25 Steam games...\n');
  
  const results = [];
  let allPassed = true;

  for (const game of games) {
    process.stdout.write(`Checking Day ${game.day}: ${game.name}...`);
    const result = await verifyGame(game);
    results.push(result);
    
    if (result.storeOk && result.headerOk) {
      console.log(' ✅');
    } else {
      console.log(' ❌');
      allPassed = false;
    }
  }

  console.log('\n' + '='.repeat(80));
  console.log('VERIFICATION RESULTS');
  console.log('='.repeat(80) + '\n');

  const failed = results.filter(r => !r.storeOk || !r.headerOk);
  
  if (allPassed) {
    console.log('✅ All 25 games verified successfully!\n');
    results.forEach(r => {
      console.log(`Day ${r.day}: ${r.name} (App ID: ${r.appId})`);
      console.log(`  Store: https://store.steampowered.com/app/${r.appId}/`);
      console.log(`  Header: https://cdn.cloudflare.steamstatic.com/steam/apps/${r.appId}/header.jpg\n`);
    });
  } else {
    console.log(`❌ ${failed.length} game(s) failed verification:\n`);
    failed.forEach(r => {
      console.log(`Day ${r.day}: ${r.name} (App ID: ${r.appId})`);
      r.errors.forEach(err => console.log(`  ❌ ${err}`));
      console.log();
    });
    
    console.log(`✅ ${results.length - failed.length} game(s) passed verification\n`);
  }

  console.log('='.repeat(80) + '\n');

  if (!allPassed) {
    process.exit(1);
  }
}

verifyAllGames().catch(error => {
  console.error('Fatal error during verification:', error);
  process.exit(1);
});
