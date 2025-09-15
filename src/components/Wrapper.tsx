import React, {ReactNode} from "react";

const Wrapper = (props: {type: string, children: ReactNode}) => {
  return <div className={`wrapper ${props.type}`}>{props.children}</div>;
}

export default Wrapper;