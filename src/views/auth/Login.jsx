// import React from "react";
// import LoginForm from "../../components/form/LoginForm";
// import { Container, Row, Col, Card } from "react-bootstrap";

// function Login() {
//   return (
//     <section className="min-vh-100 d-flex align-items-center" style={{ backgroundColor: "#f5f9fc" }}>
//       <Container className="py-4">
//         <Row className="justify-content-center">
//           <Col md={10} lg={9} xl={8}>
//             <Card className="shadow-sm overflow-hidden" style={{ borderRadius: "1rem" }}>
//               <Row className="g-0 align-items-stretch">

//                 {/* IMAGE COLUMN */}
//                 <Col md={5} className="d-none d-md-block">
//                   <img
//                     src="/TestImage.jpg"
//                     alt="login"
//                     className="w-100 h-100"                      
//                     style={{ objectFit: "cover", display: "block" }}
//                   />
//                 </Col>

//                 {/* FORM COLUMN */}
//                 <Col md={7} className="d-flex align-items-center">
//                   <div className="w-100 p-4 p-lg-5">
//                     <LoginForm />
//                   </div>
//                 </Col>

//               </Row>
//             </Card>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   );
// }

// export default Login;

// ----------------------------------------------------------------

// src/views/login/Login.jsx
import React from "react";
import LoginForm from "../../components/form/LoginForm";
import { Container, Row, Col, Card } from "react-bootstrap";

function Login() {
  return (
    <section
      className="min-vh-100 d-flex align-items-center"
      style={{ backgroundColor: "#f5f9fc" }}
    >
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col md={10} lg={9} xl={8}>
            <Card
              className="shadow-sm overflow-hidden"
              style={{ borderRadius: "1rem" }}
            >
              <Row className="g-0 align-items-stretch">
                {/* IMAGE COLUMN */}
                <Col md={5} className="d-none d-md-block">
                  <img
                    src="/TestImage.jpg"
                    alt="login"
                    className="w-100 h-100"
                    style={{
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                </Col>

                {/* FORM COLUMN */}
                <Col md={7} className="d-flex align-items-center">
                  <div className="w-100 p-4 p-lg-5 p-md-4 p-sm-5">
                    <LoginForm />
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Login;
