const Button = ({ onClick ,label, color }) => {
    return (
      <div className="space-x-4">
        {color === 'dark' ? (
          <button
           onClick={onClick} className="border-2 text-sm p-4 text-[#281506] border-[#281506] hover:bg-[#281506] hover:text-[#E4DFDC]"
          >
            {label}
          </button>
        ) : color === "white"? (
          <button
            onClick={onClick} className="border-2 text-sm p-4 text-[#E4DFDC] border-[#E4DFDC] hover:bg-[#E4DFDC] hover:text-[#281506]"
          >
            {label}
          </button>
        ) : null}
      </div>
    );
  };
  
  export default Button;
