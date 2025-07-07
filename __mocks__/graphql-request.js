module.exports = {
  GraphQLClient: jest.fn(() => ({
    request: jest.fn(),
  })),
  request: jest.fn(),
};
