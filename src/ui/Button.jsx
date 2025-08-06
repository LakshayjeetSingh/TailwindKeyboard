import React from "react";

function Button(props) {
  const {
    main,
    sub,
    height = "40px",
    width = "40px",
    special = false,
    mainLeft = false,
    mainRight = false,
    subRight = false,
  } = props;
  const SubIcon = typeof sub === "object" ? sub : undefined;
  return (
    <div
      className={`flex h-10 cursor-pointer flex-col rounded-md bg-neutral-900 p-1 text-white drop-shadow-md drop-shadow-neutral-200 hover:scale-95 hover:drop-shadow-none ${
        special ? "justify-end" : "items-center justify-around"
      } `}
      style={{ width, height }}
    >
      {sub && (
        <span className={"inline-block h-4 text-[10px]"}>
          {SubIcon ? (
            <SubIcon className={"h-3 w-3" + `${subRight ? " ml-auto" : ""}`} />
          ) : (
            sub
          )}
        </span>
      )}
      <span
        className={
          "inline-block h-4 " +
          `${mainLeft ? "text-left" : mainRight ? "text-right" : "text-center"} ${special ? "text-[10px]" : "text-sm"} `
        }
      >
        {main}
      </span>
    </div>
  );
}

export default Button;
