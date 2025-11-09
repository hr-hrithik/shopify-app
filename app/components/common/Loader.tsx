import React from "react";

type Props = {};

function Loader({}: Props) {
  return (
    <div className={`flex justify-center items-center`}>
      <s-spinner accessibilityLabel="Loading" size="large-100" />
    </div>
  );
}

export default Loader;
