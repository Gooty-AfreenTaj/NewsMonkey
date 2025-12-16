import React, { Component } from "react";

export class NewsCompo extends Component {
  render() {
    let { title, description, imageUrl, newsUrl, author, publishedAt, source } =
      this.props;
    return (
      <div>
        <div className="card">
          <img
            src={
              imageUrl ? imageUrl : "https://images.mktw.net/im-86211089/social"
            }
            className="card-img-top"
            alt="Loading..."
          />
          <div className="card-body">
            <h5 className="card-title">
              {title}..{" "}
              <span
                className="position-absolute badge rounded-pill"
                style={{
                  backgroundColor: "#444",
                  color: "white",
                  zIndex: 1,
                  top: "8px",
                  right: "5px",
                  fontSize: "11px",
                }}
              >
                {source}
              </span>
            </h5>

            <p className="card-text">{description}.</p>
            <p className="card-text">
              <small className="text-body-secondary">
                By {author ? author : "Unknown"} on{" "}
                {new Date(publishedAt).toGMTString()}
              </small>
            </p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
            >
              Read more
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsCompo;
