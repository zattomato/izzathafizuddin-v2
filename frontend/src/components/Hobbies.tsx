import React from "react";
import { Avatar, Box, Grid, Stack } from "@mui/joy";
import senjabrewLogo from "../assets/senjabrew.svg";
import FTM from "../assets/FTM.jpg";

const Hobbies = () => {
  return (
    <React.Fragment>
      <h2>Hobbies</h2>
      <p style={{ color: "gray", marginBottom: 20 }}>
        I cannot sit still, so I find myself a few side quests.
      </p>
      <Box sx={{ height: 8 }} />
      <Grid
        container
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ marginBottom: 3, py: 1.5 }}
      >
        <Grid xs={12} sm={6}>
          <a
            href="https://www.instagram.com/senjabrew.my/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <Stack
              direction="row"
              justifyContent="flex-start"
              alignItems="center"
              spacing={1}
            >
              <Avatar
                alt="SenjaBrew MY"
                src={senjabrewLogo}
                size="sm"
              >
                S
              </Avatar>
              <Stack justifyContent="flex-start" spacing={0.5}>
                <h4 style={{ margin: 0 }}>SenjaBrew MY</h4>
                <p
                  style={{
                    color: "gray",
                    fontSize: 10,
                    fontStyle: "italic",
                    margin: 0,
                  }}
                >
                  Cafe in Cyberjaya | Instagram · @senjabrew.my
                </p>
              </Stack>
            </Stack>
          </a>
        </Grid>
        <Grid
          xs={12}
          sm={6}
          display="flex"
          justifyContent={{ xs: "flex-start", sm: "flex-end" }}
          alignItems="center"
        >
          <h5 style={{ color: "gray" }}>May 2026 - Present</h5>
        </Grid>
        <Grid xs={12}>
          <h5 style={{ color: "dimgray", marginTop: 2 }}>Co-Founder</h5>
          <p style={{ color: "gray", fontSize: 12, marginTop: 2 }}>
            We bootstrapped SenjaBrew MY. I manage the café’s finances and built
            our point-of-sale and operations system from scratch. Our team uses
            it to manage orders, track inventory, scan receipts and generate
            monthly profit and loss reports. I also implemented Tap to Pay so we
            can accept contactless payments on iPhone and Android.
          </p>
        </Grid>
      </Grid>
      <Grid
        container
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ marginBottom: 3, py: 1.5 }}
      >
        <Grid xs={12} sm={6}>
          <a
            href="https://ftmtech.com.my"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              color: "inherit",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <Stack
              direction="row"
              justifyContent="flex-start"
              alignItems="center"
              spacing={1}
            >
              <Avatar alt="FTM Tech" src={FTM} size="md">
                F
              </Avatar>
              <Stack justifyContent="flex-start" spacing={0.5}>
                <h4 style={{ margin: 0 }}>FTM Tech</h4>
                <p
                  style={{
                    color: "gray",
                    fontSize: 10,
                    fontStyle: "italic",
                    margin: 0,
                  }}
                >
                  Freelance Software Dev &amp; Digital Marketing
                </p>
              </Stack>
            </Stack>
          </a>
        </Grid>
        <Grid
          xs={12}
          sm={6}
          display="flex"
          justifyContent={{ xs: "flex-start", sm: "flex-end" }}
          alignItems="center"
        >
          <h5 style={{ color: "gray" }}>February 2024 - December 2026</h5>
        </Grid>
        <Grid xs={12}>
          <h5 style={{ color: "dimgray", marginTop: 2 }}>
            Co-Founder &amp; Software Engineer
          </h5>
          <p style={{ color: "gray", fontSize: 12, marginTop: 2 }}>
            My side quest as FTM Tech: turning briefs into web and mobile
            products, connecting IoT toys to AWS, building educational
            experiences for government-linked projects, and making sure the
            right people actually find them online. I also handled the business
            paperwork, budgeted the caffeine, and led a team of developers.
          </p>
        </Grid>
      </Grid>
    </React.Fragment>
  );
};

export default Hobbies;
