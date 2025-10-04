import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getFlightByOrgId } from "../../app/flightApi";
import { selectAllFlights, selectFlightStatus } from "../../redux/flightSlice";
import {
  Box,
  Typography,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  CircularProgress,
  Card,
  CardContent,
  Stack,
  Chip,
  LinearProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  FlightTakeoff,
  Engineering,
  ArrowForward,
  ArrowRightAlt,
} from "@mui/icons-material";

const PRIMARY_COLOR = "#5A2360";
const PRIMARY_LIGHT = "#8B5F8F";
const PRIMARY_DARK = "#3D1642";
const SECONDARY_COLOR = "#FFA000";
const BACKGROUND_LIGHT = "#F9F5FA";
const BACKGROUND_DARK = "#EDE5EF";
const TEXT_PRIMARY = "#2E2E2E";
const TEXT_SECONDARY = "#5D5D5D";

const FlightAdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo: user } = useSelector((state) => state.user);

  const flights = useSelector(selectAllFlights) || [];
  console.log("Flights Data:", flights);
  const status = useSelector(selectFlightStatus);

  const activeFlights = flights.filter(
    (flight) => (flight.status || "ACTIVE") === "ACTIVE"
  ).length;
  const totalSupervisors = new Set(flights.map((flight) => flight.airline))
    .size;

  const activePercentage = Math.round(
    (activeFlights / Math.max(flights.length, 1)) * 100
  );

  useEffect(() => {
    if (user?.orgId) {
      dispatch(
        getFlightByOrgId({ orgId: user.orgId, pageNumber: 0, pageSize: 5 })
      );
    }
  }, [dispatch, user?.orgId]);

  if (status === "loading") {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          backgroundColor: BACKGROUND_LIGHT,
        }}
      >
        <CircularProgress size={60} sx={{ color: PRIMARY_COLOR }} />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: BACKGROUND_LIGHT,
        minHeight: "100",
      }}
    >
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <SummaryCard
            icon={<FlightTakeoff fontSize="large" />}
            label="Total Flights"
            value={flights.length}
            color={PRIMARY_COLOR}
            onClick={() => navigate("/manage-flight")}
            actionText="Manage Flights"
            actionIcon={<ArrowForward />}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <SummaryCard
            icon={<FlightTakeoff fontSize="large" />}
            label="Active Flights"
            value={activeFlights}
            percentage={activePercentage}
            color="#388e3c"
            chipColor="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <SummaryCard
            icon={<Engineering fontSize="large" />}
            label="Supervisors"
            value={totalSupervisors}
            color={SECONDARY_COLOR}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card
            sx={{
              boxShadow: 4,
              transition: "all 0.3s ease",
              backgroundColor: "white",
              "&:hover": {
                boxShadow: 6,
              },
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  sx={{ color: PRIMARY_DARK }}
                >
                  Recent Flights
                </Typography>
                <Button
                  variant="outlined"
                  sx={{
                    color: PRIMARY_COLOR,
                    borderColor: PRIMARY_COLOR,
                    textTransform: "none",
                    fontWeight: "bold",
                    "&:hover": {
                      borderColor: PRIMARY_DARK,
                      color: PRIMARY_DARK,
                      backgroundColor: `${PRIMARY_COLOR}10`,
                    },
                  }}
                  onClick={() => navigate("/manage-flight")}
                  endIcon={<ArrowForward />}
                >
                  View All Flights
                </Button>
              </Box>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow
                      sx={{
                        backgroundColor: BACKGROUND_DARK,
                        "& th": {
                          fontWeight: "bold",
                          color: TEXT_SECONDARY,
                        },
                      }}
                    >
                      <TableCell>Flight No</TableCell>
                      <TableCell>Airline</TableCell>
                      <TableCell>Route</TableCell>
                      <TableCell align="center">Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {flights.slice(0, 5).map((flight, idx) => {
                      return (
                        <TableRow
                          key={flight.flight_no || idx}
                          sx={{
                            transition: "background-color 0.2s",
                            "&:hover": {
                              backgroundColor: BACKGROUND_DARK,
                            },
                          }}
                        >
                          <TableCell
                            fontWeight="medium"
                            sx={{ color: TEXT_PRIMARY }}
                          >
                            {flight.flight_no}
                          </TableCell>
                          <TableCell sx={{ color: TEXT_SECONDARY }}>
                            {flight.airline}
                          </TableCell>
                          <TableCell>
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <Chip
                                label={flight.departFrom}
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: PRIMARY_COLOR,
                                  borderColor: PRIMARY_COLOR,
                                  fontWeight: "bold",
                                }}
                              />
                              <ArrowRightAlt sx={{ color: PRIMARY_COLOR }} />
                              <Chip
                                label={flight.destination}
                                size="small"
                                variant="outlined"
                                sx={{
                                  color: PRIMARY_COLOR,
                                  borderColor: PRIMARY_COLOR,
                                  fontWeight: "bold",
                                }}
                              />
                            </Box>
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={flight.status || "ACTIVE"}
                              color={
                                flight.status === "ACTIVE"
                                  ? "success"
                                  : flight.status === "MAINTENANCE"
                                  ? "warning"
                                  : "error"
                              }
                              size="small"
                              sx={{
                                fontWeight: "bold",
                                minWidth: 80,
                              }}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

const SummaryCard = ({
  icon,
  label,
  value,
  percentage,
  chipColor = "default",
  color,
  onClick,
  actionText,
  actionIcon,
}) => {
  return (
    <Card
      sx={{
        height: "100%",
        backgroundColor: "white",
        borderLeft: `4px solid ${color}`,
        boxShadow: 3,
        transition: "all 0.3s ease",
        "&:hover": {
          transform: onClick ? "translateY(-5px)" : "none",
          boxShadow: 6,
          cursor: onClick ? "pointer" : "default",
        },
      }}
      onClick={onClick}
    >
      <CardContent>
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar
            sx={{
              bgcolor: `${color}10`,
              color: color,
              width: 56,
              height: 56,
            }}
          >
            {icon}
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle1" sx={{ color: TEXT_SECONDARY }}>
              {label}
            </Typography>
            <Typography
              variant="h3"
              fontWeight="bold"
              sx={{ color: TEXT_PRIMARY }}
            >
              {value}
            </Typography>
          </Box>
        </Stack>

        {percentage ? (
          <Box sx={{ mt: 2 }}>
            <LinearProgress
              variant="determinate"
              value={percentage}
              sx={{
                height: 8,
                borderRadius: 4,
                mb: 1,
                backgroundColor: BACKGROUND_DARK,
                "& .MuiLinearProgress-bar": {
                  backgroundColor: color,
                },
              }}
            />
            <Typography variant="caption" sx={{ color: TEXT_SECONDARY }}>
              {percentage}% of total
            </Typography>
          </Box>
        ) : null}

        {actionText && (
          <Button
            fullWidth
            variant="text"
            endIcon={actionIcon}
            sx={{
              mt: 2,
              color: color,
              fontWeight: "bold",
              justifyContent: "flex-end",
              "&:hover": {
                backgroundColor: `${color}10`,
              },
            }}
          >
            {actionText}
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

export default FlightAdminDashboard;
