import React from 'react'
import Navbar from "../components/Navbar";
import { Link } from 'react-router-dom';

const Home = () => {
  return (
   
    <div className="bg-[#0f172a] text-slate-200">
       {/* <Navbar/> */}

      {/* HERO */}
      <section className="min-h-screen flex items-center">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold mb-6">
            ShopSphere
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            A minimal, modern e-commerce platform designed for performance,
            scalability, and calm user experience.
          </p>

          <div className="flex justify-center gap-4">
           
            <Link to={"/login"}  className="bg-slate-700 hover:bg-slate-600 text-slate-100 px-6 py-3 rounded-md transition" >Get started</Link>
            <button className="border border-slate-600 hover:border-slate-400 px-6 py-3 rounded-md text-slate-300 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-semibold text-center mb-14">
            Built with focus
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/60 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-2 text-slate-200">
                Clean Architecture
              </h3>
              <p className="text-slate-400 text-sm">
                Structured backend and scalable frontend design.
              </p>
            </div>

            <div className="bg-slate-800/60 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-2 text-slate-200">
                Secure by Default
              </h3>
              <p className="text-slate-400 text-sm">
                Authentication, authorization, and data safety built-in.
              </p>
            </div>

            <div className="bg-slate-800/60 rounded-lg p-6">
              <h3 className="text-lg font-medium mb-2 text-slate-200">
                Developer Friendly
              </h3>
              <p className="text-slate-400 text-sm">
                Simple UI, clean code, and easy extensibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Start building with clarity
          </h2>
          <p className="text-slate-400 mb-8">
            ShopSphere helps you focus on what matters — your product.
          </p>
          <button className="bg-slate-700 hover:bg-slate-600 text-slate-100 px-8 py-3 rounded-md transition">
            Launch Project
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} ShopSphere — Built with focus.
        </div>
      </footer>

    </div>
  );
};

export default Home;

