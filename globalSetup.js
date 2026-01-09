module.exports = async () => {
  global.localStorage = {
    getItem: () => null,
    setItem: () => {},
    removeItem: () => {},
    clear: () => {},
  };

  global.window = global;
  global.document = {};
  global.navigator = { userAgent: 'node' };
};