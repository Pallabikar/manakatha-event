import urllib.request
import re

req = urllib.request.Request('https://www.instagram.com/manakatha.events/', headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    m = re.search(r'"og:image"\s+content="([^"]+)"', html)
    if m:
        img_url = m.group(1).replace("&amp;", "&")
        print(img_url)
        urllib.request.urlretrieve(img_url, 'frontend/public/logo.jpg')
        print("Success")
    else:
        print("Not found")
except Exception as e:
    print(e)
