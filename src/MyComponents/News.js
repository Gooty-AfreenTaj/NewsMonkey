import React, { Component } from "react";
import NewsCompo from "./NewsCompo";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

export class News extends Component {
  static defaultProps = {
    pagesize: 9,
    category: "business",
  };

  static propTypes = {
    pagesize: PropTypes.number,
    category: PropTypes.string,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      page: 1,
      totalResults: 0,
    };
    document.title = `NewsMonkey - ${
      this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)
    }`;

  }

  UpdateNews = async () => {
    this.props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pagesize}`;

    this.setState({ loading: true });

    let data = await fetch(url);
    this.props.setProgress(50);
    let parsedData = await data.json();
    this.props.setProgress(100);
    this.setState({
      loading: false,
      articles: parsedData.articles,
      totalResults: parsedData.totalResults,
    });
   console.log("APP API KEY:", this.props.apiKey);
    console.log(parsedData);
    console.log("URL:", url);
  };

  fetchMoreData = async () => {
    this.setState({ page: this.state.page + 1 });

    let url = `https://newsapi.org/v2/top-headlines?category=${
      this.props.category
    }&apiKey=${this.props.apiKey}&page=${
      this.state.page + 1
    }&pageSize=${this.props.pagesize}`;

    let data = await fetch(url);
    let parsedData = await data.json();

    this.setState({
      articles: this.state.articles.concat(parsedData.articles),
      totalResults: parsedData.totalResults,
      loading: false,
    });
  };
  

  componentDidMount() {
    this.UpdateNews();
  }

 render() {
  return (
    <div>
      <h3 className="text-center" style={{ fontSize: "35px", marginTop: "80px"}}>
        NewsMonkey - Top{" "}
        {this.props.category.charAt(0).toUpperCase() +
          this.props.category.slice(1)}{" "}
        Headlines
      </h3>

      <InfiniteScroll
        dataLength={this.state.articles.length}
        next={this.fetchMoreData}
        hasMore={this.state.page <= Math.ceil(this.state.totalResults / this.props.pagesize)}
        loader={<Spinner />}
      >
        <div className="container">
          <div className="row my-3">
            {this.state.articles.map((element) => (
              <div className="col-md-4 mb-5" key={element.url}>
                <NewsCompo
                  title={element.title ? element.title : "Latest News Update"}
                  description={
                    element.description
                      ? element.description
                      : "Stay updated with the latest news from around the world."
                  }
                  imageUrl={element.urlToImage}
                  newsUrl={element.url}
                  author={element.author}
                  publishedAt={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
}
}
export default News;
