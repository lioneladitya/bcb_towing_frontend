import { useEffect } from 'react';

const TawkToChat = () => {
  useEffect(() => {
    // Tawk.to Live Chat Script
    var Tawk_API = Tawk_API || {};
    var Tawk_LoadStart = new Date();
    
    (function(){
      var s1 = document.createElement("script");
      var s0 = document.getElementsByTagName("script")[0];
      s1.async = true;
      s1.src = 'https://embed.tawk.to/692605c9dcbda419607f3dfc/1jau8d7kq';
      s1.charset = 'UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
    })();
  }, []); // Run once saat component mount

  return null; // Tidak render apa-apa
};

export default TawkToChat;
