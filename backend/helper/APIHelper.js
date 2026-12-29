class APIHelper {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }
  search() {
    const keyword = this.queryStr.keyword
      ? {
          name: {
            $regex: this.queryStr.keyword,
            $options: "i",
          },
        }
      : {};
    this.query = this.query.find({ ...keyword });
    return this;
  }
  // http://localhost:8000/api/v1/products?category=stationery&keyword=google&page=1&limit=5
  filter() {
    const queryCopy = { ...this.queryStr };
    const removeFields = ["keyword", "page", "limit"];
    removeFields.forEach((key) => delete queryCopy[key]);
    this.query = this.query.find(queryCopy);
    return this;
  }
  pagination(pageLimit) {
    const currentPage = Number(this.queryStr.page) || 1;
    const skip = pageLimit * (currentPage - 1);
    this.query = this.query.limit(pageLimit).skip(skip);
    return this;
  }
}

export default APIHelper;

/*
db.products.find({} ) returns all the products
db.product.find({ 
name: {
    $regex: this.queryStr.keyword, 
    $options: "i", // ignore case-sensitive
}
})
*/
