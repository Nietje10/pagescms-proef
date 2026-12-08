import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  cfg.addPassthroughCopy({ "public/uploads": "uploads" });
  cfg.addFilter("euro", n => "€" + Number(n).toFixed(2).replace(".", ",").replace(",00", ""));
  return { dir: { input: "content", includes: "../_includes", data: "../_data", output: "_site" } };
}
