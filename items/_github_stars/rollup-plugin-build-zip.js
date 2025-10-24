import zl from "zip-lib";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const [_, itemName] = process.env.npm_lifecycle_event.split(":");

export default function rollupPluginBuildZip() {
  return {
    name: "rollup-plugin-build-zip",
    apply: "build",
    buildEnd: () => {},
    closeBundle() {
      const buildDir = resolve(__dirname, `../../dist/${itemName}`); //打包路径
      const outputDir = resolve(
        __dirname,
        `../../releases/${itemName}/${itemName}.zip`
      ); //输出路径

      zl.archiveFolder(buildDir, outputDir).then(
        function () {
          console.log("gzip done!");
        },
        function (err) {
          console.log(err);
        }
      );
    },
  };
}
