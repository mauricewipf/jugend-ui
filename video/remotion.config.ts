import path from "path"
import { Config } from "@remotion/cli/config"
import { enableTailwind } from "@remotion/tailwind-v4"

Config.setVideoImageFormat("jpeg")
Config.setOverwriteOutput(true)

Config.overrideWebpackConfig((currentConfiguration) => {
  const withTailwind = enableTailwind(currentConfiguration)
  const repoRoot = path.resolve(process.cwd(), "..")

  return {
    ...withTailwind,
    resolve: {
      ...withTailwind.resolve,
      alias: {
        ...(withTailwind.resolve?.alias ?? {}),
        "@/lib/fonts/ambrosia": path.resolve(
          process.cwd(),
          "src/shims/ambrosia.ts"
        ),
        "@": repoRoot,
        // Ensure a single React instance when importing components from parent repo
        react: path.resolve(process.cwd(), "node_modules/react"),
        "react-dom": path.resolve(process.cwd(), "node_modules/react-dom"),
      },
    },
  }
})
