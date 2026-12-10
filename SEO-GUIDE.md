# Submit Your Portfolio to Google Search Console

## 1. Verify Ownership
1. Go to https://search.google.com/search-console
2. Add property → choose URL prefix: `https://vann-seavlong.vercel.app/`
3. Verify via HTML tag method (easiest for Next.js):
   - Copy the `<meta name="google-site-verification" content="..." />` tag
   - Add it inside `<Head>` in `src/pages/_document.tsx`
   - Deploy, then click Verify

## 2. Submit Sitemap
1. In Search Console → Sitemaps
2. Enter `sitemap.xml` → Submit
3. Status should become "Success" within minutes

## 3. Request Indexing (optional, speeds up)
1. URL Inspection → paste `https://vann-seavlong.vercel.app/`
2. Click "Request Indexing"
3. Repeat for key project pages if needed

## 4. Check Coverage
- Monitor "Pages" report for indexed vs excluded URLs
- Fix any "Crawled - currently not indexed" issues

## Tips
- Keep content unique and descriptive
- Ensure site loads fast (Vercel handles this)
- Add internal links between pages (already done via Navbar/Footer)
- Re-submit sitemap after major content changes
