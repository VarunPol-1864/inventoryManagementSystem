const Header = () => {
  return (
    <>
      <div className="w-full py-4 px-4 sm:px-6 bg-yellow-100 backdrop-blur-sm border-b border-amber-200/50 rounded-b-4xl md:rounded-b-[3rem] shadow-sm shadow-slate-200/80 transition-all">
        <div className="flex flex-col items-center justify-center gap-1 md:gap-2 max-w-[calc(100%-4rem)] mx-auto">
          <h1 className="text-amber-500 text-3xl sm:text-4xl md:text-5xl font-extrabold text-center tracking-tight drop-shadow-sm w-full wrap-break-word">
            ISKCON Kolhapur
          </h1>

          <h3 className="text-blue-700 text-sm sm:text-base md:text-xl font-bold text-center tracking-wide uppercase opacity-90 w-full wrap-break-word">
            Radha Krupa Kitchen
          </h3>
        </div>
      </div>
    </>
  );
};

export default Header;
