// 会话存储
export const getSession = (key) => {
  const data = sessionStorage.getItem(key);
  return data ? JSON.parse(data) : "";
};

export const setSession = (key, data) => {
  sessionStorage.setItem(key, JSON.stringify(data));
};

export const clearSession = () => {
  sessionStorage.clear();
};

// 永久存储
export const getStorage = (key) => {
  const value = localStorage.getItem(key);
  return JSON.parse(value);
};

export const setStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const clearStorage = () => {
  localStorage.clear();
};

// cookie
export const setCookie = (key, cvalue, exdays) => {
  var d = new Date();
  d.setTime(d.getTime() + exdays * 24 * 60 * 60 * 1000);
  var expires = "expires=" + d.toUTCString();
  document.cookie = key + "=" + cvalue + "; " + expires;
};

export const getCookie = (key) => {
  var name = key + "=";
  var ca = document.cookie.split(";");
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i].trim();
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
};

export const clearCookie = (key) => {
  setCookie(key, "", -1);
};
