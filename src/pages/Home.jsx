import React from "react";
import Navbar from "../components/Navbar";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import "./Home.css";
import MySwiper from "../components/Myswiper";
import Typography from "@mui/material/Typography";
import CountUp from "../components/ReactBits/CountUp";
import InstagramIcon from "@mui/icons-material/Instagram";
import XIcon from "@mui/icons-material/X";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Link } from "react-router-dom";
import TextField from "@mui/material/TextField";

const Home = () => {
  // console.log(screen.width);
  return (
    <>
      <Navbar />

      {/* Hero Section Starts */}
      <div className="!w-full h-full lg:h-96 bg-purple-100">
        <Container className="h-full" maxWidth="lg">
          <Grid className="w-full h-full" container>
            <Grid className="" size={{ xs: 12, sm: 12, md: 8, lg: 6, xl: 6 }}>
              <div
                className="flex flex-col h-full justify-center"
                style={{
                  paddingRight: "24px",
                  paddingLeft: "24px",
                  paddingTop: "24px",
                }}
              >
                <p className="text-4xl md:text-5xl w-full leading-12 text-amber-900">
                  Lessons And Insights <br />{" "}
                  <span className="text-amber-500">from 8 years</span>
                </p>
                <p className="leading-8 !md:leading-12">
                  Where to grow your business as a photographer: site or social
                  media?
                </p>
                <Button className="w-25 !mt-3 registerbtn" variant="contained">
                  Register
                </Button>
              </div>
            </Grid>
            <Grid
              className="flex justify-center items-center"
              size={{ xs: 12, sm: 12, md: 4, lg: 6, xl: 6 }}
            >
              <div className="h-[300px] w-full flex items-center justify-center">
                <MySwiper />
              </div>
            </Grid>
          </Grid>
        </Container>
      </div>
      {/* Hero Section Ends */}

      {/* Our Clients Section Starts */}
      <section className="!py-5">
        <div className="flex flex-col justify-center items-center flex-wrap w-auto !my-3">
          <Typography
            variant="p"
            className="text-2xl md:text-4xl text-gray-700"
          >
            Our Clients
          </Typography>
          <Typography className="!py-3" variant="caption" color="textDisabled">
            We have been working with some Fortune 500+ clients
          </Typography>
          <div className="!w-full max-w-screen-xl mx-auto flex justify-evenly items-center flex-wrap gap-4">
            {[
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6EgD1wsceDe_Crja5DEXjN-LB4pt9NN3tfcFqePuMYapcfHOQkTvEETTM2IdZKQB5AvQ&usqp=CAU",
              "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/business-logo-design-template-78655edda18bc1196ab28760f1535baa_screen.jpg?ts=1735230095",
              "https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg",
              "https://img.freepik.com/premium-vector/creative-elegant-abstract-minimalistic-logo-design-vector-any-brand-company_1287271-12803.jpg?semt=ais_hybrid&w=740",
              "https://static.vecteezy.com/system/resources/previews/047/284/658/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg",
              "https://img.freepik.com/premium-vector/beautiful-unique-logo-design-ecommerce-retail-company_1287271-14561.jpg",
            ].map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt=""
                className="w-20 h-20 object-contain"
              />
            ))}
          </div>
        </div>
      </section>
      {/* Our Clients Section Ends */}

      {/* Key Features Section Starts */}
      <section className="!py-5">
        <div className="flex flex-col justify-center items-center">
          <Typography
            variant="p"
            className="text-2xl md:text-4xl text-center text-gray-700"
          >
            Manage your entire community <br /> in a single system
          </Typography>
          <Typography className="!py-3" variant="caption" color="textDisabled">
            Who is Nextcent suitable for?
          </Typography>
        </div>

        <div className="flex justify-evenly items-center flex-wrap !mt-5 gap-2">
          <div className="card bg-gray-50 flex flex-col justify-center items-center rounded-4xl !p-4 w-64 h-fit">
            <img
              src="https://static.thenounproject.com/png/428433-200.png"
              className="w-14 h-14"
              alt=""
            />
            <Typography variant="h5" className="text-center text-gray-700">
              Membership <br /> Organizations
            </Typography>
            <Typography
              className="!pt-4 text-justify"
              variant="caption"
              color="textDisabled"
            >
              Our membership management software provides full automation of
              membership renewals and payments
            </Typography>
          </div>
          <div className="card bg-gray-50 flex flex-col justify-center items-center rounded-4xl !p-4 w-64 h-fit">
            <img
              src="https://static.thenounproject.com/png/428433-200.png"
              className="w-14 h-14"
              alt=""
            />
            <Typography variant="h5" className="text-center text-gray-700">
              Membership <br /> Organizations
            </Typography>
            <Typography
              className="!pt-4 text-justify"
              variant="caption"
              color="textDisabled"
            >
              Our membership management software provides full automation of
              membership renewals and payments
            </Typography>
          </div>
          <div className="card bg-gray-50 flex flex-col justify-center items-center rounded-4xl !p-4 w-64 h-fit">
            <img
              src="https://static.thenounproject.com/png/428433-200.png"
              className="w-14 h-14"
              alt=""
            />
            <Typography variant="h5" className="text-center text-gray-700">
              Membership <br /> Organizations
            </Typography>
            <Typography
              className="!pt-4 text-justify"
              variant="caption"
              color="textDisabled"
            >
              Our membership management software provides full automation of
              membership renewals and payments
            </Typography>
          </div>
        </div>
      </section>
      {/* Key Features Section Ends */}

      {/* Learn More Section Starts */}
      <section className="!py-4">
        <div className=" bg-purple-100">
          <Container className="!py-4" maxWidth="xl">
            <Grid className="w-full" container>
              <Grid
                className="flex justify-center items-start"
                size={{ xs: 12, sm: 12, md: 4, lg: 5, xl: 6 }}
              >
                <div className="w-100 !p-4">
                  <img
                    className="w-fit object-cover rounded-4xl"
                    src="https://static.vecteezy.com/system/resources/previews/015/952/349/non_2x/web-development-programmer-and-code-testing-in-augmented-reality-illustration-vector.jpg"
                    alt=""
                  />
                </div>
              </Grid>
              <Grid className="" size={{ xs: 12, sm: 12, md: 8, lg: 7, xl: 6 }}>
                <div className="flex flex-col h-full  justify-center items-start !p-3">
                  <p className="text-2xl md:text-4xl text-start  text-gray-700">
                    The unseen of spending three years at Pixelgrade
                  </p>
                  <Typography
                    className="!py-3 text-start !md:text-start !lg:text-start"
                    variant="caption"
                    color="textDisabled"
                  >
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    sit amet justo ipsum. Sed accumsan quam vitae est varius
                    fringilla. Pellentesque placerat vestibulum lorem sed porta.
                    Nullam mattis tristique iaculis. Nullam pulvinar sit amet
                    risus pretium auctor. Etiam quis massa pulvinar, aliquam
                    quam vitae, tempus sem. Donec elementum pulvinar odio.
                  </Typography>
                  <Button
                    className="w-25 !mt-3 registerbtn"
                    variant="contained"
                  >
                    Register
                  </Button>
                </div>
              </Grid>
            </Grid>
          </Container>
        </div>
      </section>
      {/* Learn More Section Ends */}

      {/* Numbers Section Starts */}
      <section className="!pb-5">
        <div className="flex flex-col justify-center items-center !py-5">
          <Typography
            variant="p"
            className="text-2xl md:text-4xl text-gray-700"
          >
            Numbers that matter
          </Typography>
          <Typography className="!pt-3" variant="caption" color="textDisabled">
            We have been working with some Fortune 500+ clients
          </Typography>
        </div>
        <div className="flex justify-evenly items-center flex-wrap !my-2 gap-2">
          {[
            { number: "1000", label: "Happy Clients" },
            { number: "500", label: "Projects Completed" },
            { number: "300", label: "Awards Won" },
            { number: "50", label: "Countries Served" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="card bg-gray-50 flex flex-col justify-center items-center rounded-4xl !p-4 w-64 h-fit"
            >
              <Typography variant="h4" className="text-center text-gray-700">
                <CountUp
                  from={0}
                  to={item.number}
                  separator=","
                  direction="up"
                  duration={1}
                  className="count-up-text"
                />
                <span>+</span>
              </Typography>
              <Typography
                className="!pt-2 text-center"
                variant="caption"
                color="textDisabled"
              >
                {item.label}
              </Typography>
            </div>
          ))}
        </div>
      </section>
      {/* Numbers Section Ends */}

      {/* ReadMore Section Starts */}
      <section className="!py-5">
        <div className="flex flex-col justify-center items-center">
          <Typography
            variant="p"
            className="text-2xl md:text-4xl text-gray-700"
          >
            Caring is the new marketing
          </Typography>
          <Typography
            maxWidth="sm"
            className="!text-center !p-3"
            variant="caption"
            color="textDisabled"
          >
            The Nextcent blog is the best place to read about the latest
            membership insights, trends and more. See who's joining the
            community, read about how our community are increasing their
            membership income and lot's more.​
          </Typography>
        </div>

        <div className="flex justify-evenly flex-wrap !mt-5 gap-1">
          <div className="read-more-cards-container">
            <img
              src="https://img.freepik.com/free-photo/unrecognizable-asian-woman-sitting-cafe-working-laptop_1098-17167.jpg?semt=ais_hybrid&w=740&q=80"
              alt=""
            />
            <div className="bg-gray-50 shadow-lg readMore-position-div">
              Revamping the Membership Model with Triathlon Australia
              <div>
                <Button
                  style={{ display: "block", width: "-webkit-fill-available" }}
                  className="!underline underline-offset-2"
                  variant="text"
                  color="success"
                >
                  Read More &rarr;
                </Button>
              </div>
            </div>
          </div>
          <div className="read-more-cards-container">
            <img
              src="https://img.freepik.com/free-photo/young-woman-working-laptop-home_169016-22527.jpg?semt=ais_hybrid&w=740&q=80"
              alt=""
            />
            <div className="bg-gray-50 shadow-lg readMore-position-div">
              What are your safeguarding responsibilities and how can you manage
              them?
              <Button
                style={{ display: "block", width: "-webkit-fill-available" }}
                className="!underline underline-offset-2"
                variant="text"
                color="success"
              >
                Read More &rarr;
              </Button>
            </div>
          </div>
          <div className="read-more-cards-container">
            <img
              src="https://freerangestock.com/sample/40047/working-on-laptop.jpg"
              alt=""
            />
            <div className="bg-gray-50 shadow-lg readMore-position-div">
              <Typography variant="p" color="initial">
                Creating Streamlined Safeguarding Processes with OneRen
              </Typography>
              <Button
                style={{ display: "block", width: "-webkit-fill-available" }}
                className=" !underline underline-offset-2"
                variant="text"
                color="success"
              >
                Read More &rarr;
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* ReadMore Section Ends */}

      {/* Get a Demo Section Starts */}
      <section className="!py-5 bg-purple-100">
        <div className="!p-3  flex flex-col justify-center items-center">
          <Typography className=" text-gray-700" variant="h3">
            Pellentesque suscipit fringilla libero eu.
          </Typography>
          <Button className="!mt-3 registerbtn" variant="contained">
            Get a Demo &rarr;
          </Button>
        </div>
      </section>
      {/* Get a Demo Section Ends */}

      {/* Footer Section Starts */}
      <footer className="!mt-8 !py-10 w-full">
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 5, xl: 5 }}>
              <div className=" text-white flex flex-col justify-center items-start">
                <Typography variant="h4" className="">
                  Nextcent
                </Typography>
                <Typography className=" text-start !py-4" variant="caption">
                  Copyright © 2020 Landify UI Kit. <br /> All rights reserved.
                </Typography>

                <div className="flex justify-start items-center gap-3">
                  <Link to="/">
                    <InstagramIcon fontSize="medium" />
                  </Link>
                  <Link to="/">
                    <XIcon fontSize="medium" />
                  </Link>
                  <Link to="/">
                    <YouTubeIcon fontSize="medium" />
                  </Link>
                </div>
              </div>
            </Grid>

            <Grid size={{ xs: 12, sm: 12, md: 12, lg: 7, xl: 7 }}>
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div className="">
                  <Typography variant="h6" color="white">
                    Company
                  </Typography>
                  <ul className="list-none !p-0 !m-0">
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        About us
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Blog
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Contact us
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Pricing
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <Typography variant="h6" color="white">
                    Support
                  </Typography>
                  <ul className="list-none !p-0 !m-0">
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Help Center
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Terms of Service
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Legal
                      </Link>
                    </li>
                    <li className="!py-1">
                      <Link to="/" className="text-white hover:underline">
                        Privacy Policy
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <Typography variant="h6" color="White">
                    Stay up to date
                  </Typography>
                  <TextField
                  sx={{ input: { color: 'black',bgcolor:"white" } }}
                    label="Your Email"
                    className="!mt-3 !w-80"
                    variant="filled"
                    color="white"
                  />
                </div>

              </div>
            </Grid>
          </Grid>
        </Container>
      </footer>
      {/* Footer Section Ends */}
    </>
  );
};

export default Home;
