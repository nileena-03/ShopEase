import React from "react";

export default function Footer(){
  return (
    <footer className="mt-12 bg-rose-50 border-t border-rose-100">
      <div className="container mx-auto px-6 py-8 text-center">
        <p className="text-sm text-slate-600">© {new Date().getFullYear()} Nileena S. All rights reserved.</p>
        <div className="mt-3 space-x-4">
          <a className="text-sm text-pink-600" href="#">GitHub</a>
          <a className="text-sm text-pink-600" href="#">LinkedIn</a>
          <a className="text-sm text-pink-600" href="#">Email</a>
        </div>
      </div>
    </footer>
  );
}
