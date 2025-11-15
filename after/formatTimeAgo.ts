export function formatTimeAgo(timestamp: string | number) {
  if (typeof timestamp === "number" || timestamp === "") {
    return null;
  }
  const month1 = new Date(timestamp).getMonth();
  const month2 = new Date().getMonth();
  const date1 = new Date(timestamp).getMonth();
  const date2 = new Date().getMonth();
  const hour1 = new Date(timestamp).getHours();
  const hour2 = new Date().getHours();
  const min1 = new Date(timestamp).getHours();
  const min2 = new Date().getHours();
  if (month1 === month2) {
    if (date1 == date2) {
      if (hour1 == hour2) {
        if (min1 == min2) {
          return "now";
        } else {
          if (min1 > min2) {
            return `${min1 - min2} min ago`;
          } else {
            return `${min2 - min1} min ago`;
          }
        }
      }
      if (hour1 > hour2) {
        return `${hour1 - hour2} hour ago`;
      } else {
        return `${hour2 - hour1} hour ago`;
      }
    } else {
      if (date1 > date2) {
        return `${date1 - date2} days ago`;
      } else {
        return `${date2 - date1} days ago`;
      }
    }
  } else {
    return `${month2 - month1} Month Ago`;
  }
}

console.log(new Date());
