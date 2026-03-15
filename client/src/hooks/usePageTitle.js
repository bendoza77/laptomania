import { useEffect } from "react";

const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Laptomania` : "Laptomania";
  }, [title]);
};

export default usePageTitle;
