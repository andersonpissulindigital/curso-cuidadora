import https from 'https';

https.get('https://mkt.diretrizprofissionalizante.com.br/cuidadora-de-idosos', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const images = new Set();
    const videos = new Set();
    
    // Simple regex to grab src from img and iframe
    const imgRegex = /<img[^>]+src=["']([^"']+)["']/gi;
    const iframeRegex = /<iframe[^>]+src=["']([^"']+)["']/gi;
    
    let match;
    while ((match = imgRegex.exec(data)) !== null) {
      if(!match[1].startsWith('data:')) images.add(match[1]);
    }
    
    while ((match = iframeRegex.exec(data)) !== null) {
      videos.add(match[1]);
    }
    
    console.log("=== IMAGES ===");
    console.log(Array.from(images).join('\n'));
    console.log("=== VIDEOS ===");
    console.log(Array.from(videos).join('\n'));
  });
}).on('error', err => {
  console.error(err);
});
