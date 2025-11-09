const webpack = require("webpack");
const path = require("path");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");
const dotenv = require("dotenv");
const fs = require("fs");

// --- Load the right .env file based on NODE_ENV ---
const envFile = `.env.${process.env.NODE_ENV || "development"}`;
const envPath = fs.existsSync(envFile) ? envFile : ".env";
dotenv.config({ path: envPath });

// --- Reduce all env vars to a stringified object for DefinePlugin ---
const envKeys = Object.keys(process.env)
  .filter((key) => key.startsWith("NEXT_PUBLIC_"))
  .reduce((acc, key) => {
    acc[key] = JSON.stringify(process.env[key]);
    return acc;
  }, {});

module.exports = {
  mode: "development",
  entry: "./src/index.tsx", // Entry now supports TS/TSX,
  output: {
    path: path.resolve(__dirname, "../extensions/eldorai-assistant/assets"),
    filename: "shopping-assistant.js",
  },
  module: {
    rules: [
      // --- JS/TS/TSX ---
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [
              "@babel/preset-env", // for modern JS
              "@babel/preset-react", // for JSX
              "@babel/preset-typescript", // for TypeScript
            ],
          },
        },
      },

      {
        test: /\.css$/,
        use: [
          "to-string-loader",
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                config: path.resolve(__dirname, "postcss.config.mjs"),
              },
            },
          },
        ],
      },

      // --- Images (SVG, PNG, etc.) ---
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/inline",
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"], // allows imports without extensions
    alias: {
      "@": path.resolve(__dirname, "src"), // 👈 Add this line
    },
  },
  plugins: [
    new webpack.DefinePlugin({
      "process.env": envKeys,
    }),
  ],
};
