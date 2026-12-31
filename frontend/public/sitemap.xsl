<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>
  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap — NOVERA TRUE REALITY</title>
        <style>
          body { font-family: system-ui, -apple-system, sans-serif; background: #f5f7fb; color: #1d2f57; margin: 0; padding: 32px 20px; }
          .wrap { max-width: 900px; margin: 0 auto; background: #ffffff; border: 1px solid #dfe5f0; border-radius: 12px; padding: 24px 28px; box-shadow: 0 10px 28px rgba(13, 32, 64, 0.06); }
          h1 { margin: 0 0 6px; font-size: 22px; color: #0d2040; }
          p { margin: 0 0 20px; font-size: 14px; color: #475787; }
          table { width: 100%; border-collapse: collapse; font-size: 14px; }
          th { text-align: left; padding: 10px 12px; background: #0d2040; color: #f4df9e; font-weight: 600; }
          td { padding: 10px 12px; border-bottom: 1px solid #eaeef6; }
          a { color: #1d2f57; font-weight: 600; text-decoration: none; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>NOVERA — TRUE REALITY Sitemap</h1>
          <p>Total URLs: <xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></p>
          <table>
            <thead>
              <tr>
                <th>URL</th>
                <th>Change Frequency</th>
                <th>Priority</th>
              </tr>
            </thead>
            <tbody>
              <xsl:for-each select="sitemap:urlset/sitemap:url">
                <tr>
                  <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc"/></a></td>
                  <td><xsl:value-of select="sitemap:changefreq"/></td>
                  <td><xsl:value-of select="sitemap:priority"/></td>
                </tr>
              </xsl:for-each>
            </tbody>
          </table>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
