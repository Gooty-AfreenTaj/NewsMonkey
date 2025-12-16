import "./App.css";
import React, { Component } from "react";
import Navbar from "./MyComponents/Navbar";
import News from "./MyComponents/News";
import { Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

export class App extends Component {
  pagesize = 15;
  apiKey = process.env.REACT_APP_NEWS_API;

  state = {
    progress: 30,
  };

  setProgress = (progress) => {
    this.setState({ progress: progress });
  };

  render() {
    return (
      <div>
        <Navbar />
        <LoadingBar color="#FF4F81" progress={this.state.progress} />
        <Routes>
          <Route
            exact
            path="/"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="General"
                pagesize={this.pagesize}
                category="general"
              />
            }
          />
          <Route
            exact
            path="/business"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Business"
                pagesize={this.pagesize}
                category="business"
              />
            }
          />
          <Route
            exact
            path="/entertainment"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Entertainment"
                pagesize={this.pagesize}
                category="entertainment"
              />
            }
          />
          <Route
            exact
            path="/health"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Health"
                pagesize={this.pagesize}
                category="health"
              />
            }
          />
          <Route
            exact
            path="/science"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Science"
                pagesize={this.pagesize}
                category="science"
              />
            }
          />
          <Route
            exact
            path="/sports"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Sports"
                pagesize={this.pagesize}
                category="sports"
              />
            }
          />
          <Route
            exact
            path="/technology"
            element={
              <News
                setProgress={this.setProgress}
                apiKey={this.apiKey}
                key="Technology"
                pagesize={this.pagesize}
                category="technology"
              />
            }
          />
        </Routes>
      </div>
    );
  }
}

export default App;
