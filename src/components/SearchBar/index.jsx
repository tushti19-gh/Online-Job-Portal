import React from "react";

function SearchBar() {
  return (
    <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 mt-10">
      <select className="w-64 py-3 pl-4 bg-zinc-200 font-seibold rounded-md">
        <option value="" disabled hidden selected>
          Job Role
        </option>
        <option value="Ios Developer">Ios Developer</option>
        <option value="Android Developer">Android Developer</option>
        <option value="Web Developer">Web Developer</option>
        <option value="Data Scientist">Data Scientist</option>
        <option value="Full Stack Developer">Full Stack Developer</option>
        <option value="Backend Developer">Backend Developer</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Software Engineer">Software Engineer</option>
      </select>

      <select className="py-3 pl-4 w-64 bg-zinc-200 font-seibold rounded-md ml-4">
        <option value="" disabled hidden selected>
          Job Mode
        </option>
        <option value="Full Time">Full Time</option>
        <option value="Part Time">Part Time</option>
        <option value="Internship">Internship</option>
      </select>

      <select className="py-3 pl-4 w-64 bg-zinc-200 font-seibold rounded-md ml-4">
        <option value="" disabled hidden selected>
          Job Location
        </option>
        <option value="Remote">Remote</option>
        <option value="Onsite">Onsite</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <select className="py-3 pl-4 w-64 bg-zinc-200 font-seibold rounded-md ml-4">
        <option value="" disabled hidden selected>
          Experience
        </option>
        <option value="Fresher">Fresher</option>
        <option value="1-2 Years">1-2 Years</option>
        <option value="2-3 Years">2-3 Years</option>
        <option value="3-4 Years">3-4 Years</option>
        <option value="4-5 Years">4-5 Years</option>
        <option value="5+ Years">5+ Years</option>
      </select>
      <button className="w-64 bg-blue-500 text-white font-bold py-3 pl-4 rounded-md hover:bg-blue-600 transition-colors duration-300">
        Search
      </button>
    </div>
  );
}

export default SearchBar;
