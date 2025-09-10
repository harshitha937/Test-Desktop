"use client";
import { Provider } from "react-redux";
import { store } from "../store";
import Sidebar from "../components/Sidebar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex h-screen bg-gray-100">
        <Provider store={store}>
          <Sidebar />
          <main className="flex-1 p-6 overflow-y-auto">{children}</main>
        </Provider>
      </body>
    </html>
  );
}
