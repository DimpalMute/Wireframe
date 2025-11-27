import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/userSlice";
import { FaTimes } from "react-icons/fa";

export default function Home() {
  const dispatch = useDispatch();
  const [showLoader, setShowLoader] = useState(true);
  const [page, setPage] = useState(0);
  const itemsPerPage = 3;

  const start = page * itemsPerPage;
  const end = start + itemsPerPage;

  const { posts, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const visiblePosts = posts.slice(start, end);
  

useEffect(() => {
  const timer = setTimeout(() => {
    setShowLoader(false);
  }, 1000);

  return () => clearTimeout(timer);
}, []);

if (showLoader) {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <h3 className="fw-bold text-center">Loading...</h3>
    </div>
  );
}


  return (
    <Container fluid className="p-4">
      <Row className="gap-4 justify-content-center">

       
        <Col lg={4} md={12} className="bg-light p-4 rounded-4">

          
          <Card className="shadow-sm p-3 mb-4 rounded-4">
            <Row className="align-items-center">
              <Col xs={4}>
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6LXNJFTmLzCoExghcATlCWG85kI8dsnhJng&s"
                   alt="Product" className="img-fluid rounded-circle"
                 
                />
              </Col>
              <Col xs={8}>
                <h6 className="mb-0 fw-bold">Hi Reader,</h6>
                <small>Here's your News!</small>
              </Col>
            </Row>
          </Card>

          
          <Card className="shadow-sm p-4 mb-4 text-center rounded-4">
            <h5 className="fw-bold">View Toggle</h5>
            <div className="d-flex justify-content-center mt-3">
              <div className="bg-success text-white px-4 py-2 rounded-pill">
                List View
              </div>
            </div>
          </Card>

     
          <Card className="shadow-sm p-4 text-center rounded-4">
            <h5 className="fw-bold">Have a Feedback?</h5>
            <Button className="mt-3" variant="success">
              We're Listening!
            </Button>
          </Card>

        </Col>

        <Col lg={7} md={12} className="bg-light p-4 rounded-4">

          {loading && <h5>Loading...</h5>}
          {error && <h5 className="text-danger">{error}</h5>}

          {visiblePosts.map((item) => (
            <Card key={item.id} className="shadow-sm p-3 mb-3 rounded-4">
              <Row className="align-items-center">
                <Col xs={2}>
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    className="img-fluid rounded-circle"
                    alt="Post"
                  />
                </Col>

                <Col xs={9}>
                  <h6 className="fw-bold mb-1">{item.title}</h6>
                  <p className="mb-0 text-muted">{item.body}</p>
                  <small className="text-secondary">
                    Mon, 21 Dec 2020 14:57 GMT
                  </small>
                </Col>

                <Col xs={1} className="text-end">
                  <FaTimes className="text-danger cursor-pointer" />
                </Col>
              </Row>
            </Card>
          ))}

          
          <div className="d-flex justify-content-between mt-3">
            <Button
              disabled={page === 0}
              onClick={() => setPage(page - 1)}
            >
              Back
            </Button>

            <Button
              disabled={end >= posts.length}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>

        </Col>
      </Row>
    </Container>
  );
}
