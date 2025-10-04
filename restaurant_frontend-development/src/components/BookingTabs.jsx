import React, { useState, useRef, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Card, CardBody } from "@material-tailwind/react";
import "./BookingTabs.css";
import DatePicker from "../components/DatePicker";
import DropDownSelector from "../components/DropDownSelector";
import { fetchHotelsByLocation, fetchHotelsByCity } from "../app/hotelApi";
import { useDispatch, useSelector } from "react-redux";

function BookingTabs({ onBookingSubmit  }) {
  const [checkInDate, setCheckInDate] = useState(new Date());
  const [checkOutDate, setCheckOutDate] = useState(new Date());
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);
  const [isCheckOutOpen, setIsCheckOutOpen] = useState(false);
  const [calendarPosition, setCalendarPosition] = useState({ top: 0, left: 0 });
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedRooms, setSelectedRooms] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const calendarRef = useRef(null);
  const dispatch = useDispatch();

  const locations = useSelector((state) => state.hotels.locations);
  useEffect(() => {
    dispatch(fetchHotelsByLocation());
  }, [dispatch]);

  useEffect(() => {
    if (selectedCity) {
      dispatch(
        fetchHotelsByCity({
          city: selectedCity,
          hotelRooms: selectedRooms,
          page: 0,
          size: 20,
        })
      );
    }
  }, [selectedCity, selectedRooms, dispatch]);

  const handleDateChange = (newDate, isCheckIn) => {
    if (isCheckIn) {
      setCheckInDate(newDate);
      setIsCheckInOpen(false);
    } else {
      setCheckOutDate(newDate);
      setIsCheckOutOpen(false);
    }
  };

  const toggleCalendar = (e, isCheckIn) => {
    const rect = e.target.getBoundingClientRect();
    setCalendarPosition({
      top: rect.bottom + window.scrollY + 10,
      left: rect.left + window.scrollX,
    });

    if (isCheckIn) {
      setIsCheckInOpen(true);
      setIsCheckOutOpen(false);
    } else {
      setIsCheckOutOpen(true);
      setIsCheckInOpen(false);
    }
  };
  const submitData = () => {
    if (!selectedRooms || isNaN(selectedRooms)) {
      alert("Please select a valid number of rooms.");
      return;
    }

    

    setIsLoading(true);
    const bookingData = {
      checkInDate,
      checkOutDate,
      selectedCity,
      selectedRooms: parseInt(selectedRooms, 10), 
    };

    onBookingSubmit(bookingData);

    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="flex justify-center p-4">
      <Card className="w-full max-w-5xl bg-[#320D36] text-white shadow-lg rounded-xl p-6 relative">
        <CardBody className="flex flex-col md:flex-row items-center justify-between gap-4">
          <DatePicker
            onClick={(e) => toggleCalendar(e, true)}
            label="CHECK-IN"
            date={checkInDate}
            className="w-full md:w-1/3 bg-[#5A2360] text-white p-4 rounded-lg text-center cursor-pointer"
          />
          <DatePicker
            onClick={(e) => toggleCalendar(e, false)}
            label="CHECK-OUT"
            date={checkOutDate}
            className="w-full md:w-1/3 bg-[#5A2360] text-white p-4 rounded-lg text-center cursor-pointer"
          />
          <DropDownSelector
            label="ROOMS"
            value={selectedRooms}
            onChange={(e) => setSelectedRooms(e.target.value || "1")} 
            label1="--select rooms--"
            options={["1", "2", "3", "4", "5"]}
            className="w-full md:w-1/3 bg-[#5A2360] text-white p-4 rounded-lg text-center cursor-pointer"
          />
          <DropDownSelector
            label="LOCATION"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            label1="--select city--"
            options={locations || []}
            className="w-full md:w-1/3 bg-[#5A2360] text-white p-4 rounded-lg text-center cursor-pointer"
          />

          <div
            onClick={submitData}
            className="w-full md:w-1/3 bg-[#5A2360] text-white p-4 rounded-lg text-center cursor-pointer"
          >
            <button type="submit" className="py-3 cursor-pointer">
              Search
            </button>
          </div>
        </CardBody>
      </Card>

      {isCheckInOpen && (
        <div
          ref={calendarRef}
          style={{
            position: "absolute",
            top: calendarPosition.top,
            left: calendarPosition.left,
          }}
          className="border rounded-sm shadow-lg z-50"
        >
          <Calendar
            onChange={(newDate) => handleDateChange(newDate, true)}
            value={checkInDate}
            minDate={new Date()}
            className="react-calendar"
          />
        </div>
      )}

      {isCheckOutOpen && (
        <div
          ref={calendarRef}
          style={{
            position: "absolute",
            top: calendarPosition.top,
            left: calendarPosition.left,
          }}
          className="border rounded-sm shadow-lg z-50"
        >
          <Calendar
            onChange={(newDate) => handleDateChange(newDate, false)}
            value={checkOutDate}
            minDate={checkInDate}
            className="react-calendar"
          />
        </div>
      )}
    </div>
  );
}

export default BookingTabs;
