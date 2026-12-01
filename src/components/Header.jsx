export const Header = () => {
  return (
    <header>
      {" "}
      <div
        className="
        flex 
        justify-between  
        items: center
        h-[81px]
        border-4 border-[#FDF9F1] border-b-[#ECE8E0] 
        "
      >
        <div>The Monograph</div>
        <div className="flex justify-center gap-[20px] ">
          <a href="">ESSAYS</a> <a href="">ARCHIVE</a> <a href="">ABOUT</a>{" "}
          <a href="">NEWSLETTER</a> <a href="">SEARCH</a>{" "}
        </div>
        <div>ACCOUNT</div>
      </div>
    </header>
  );
};
