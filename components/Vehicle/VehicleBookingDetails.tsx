"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from 'next/image';
import {
  faUser, faPhone, faEnvelope, faCalendar, faMapMarkerAlt,
  faIdCard, faCar, faCreditCard, faTachometerAlt, faVideo, faCamera, faDollarSign,faTimes
} from "@fortawesome/free-solid-svg-icons";
import { BookingData, Booking } from "@/lib/BookingData";
import { driversData } from "@/lib/DriversData";

// Add proper types for defects
interface Defect {
  description: string;
  images?: File[];
}

interface VehicleBookingDetailsProps {
  booking?: BookingData; // optional, defaults to first booking
  onClose: () => void;
}

export default function VehicleBookingDetails({
  booking = Booking[0],
  onClose,
}: VehicleBookingDetailsProps) {
  const driver =
    booking.driverType === "ourDriver"
      ? driversData.find((d) => d.id === booking.driverId)
      : null;

  const formatDateTime = (dateStr: string) =>
    new Date(dateStr).toLocaleString();

  // Safe defaults
  const vehicleConditionPhotos: File[] = booking.vehicleConditionPhotos || [];
  const vehicleDefects: Defect[] = booking.vehicleDefects || [];

  return (
 <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-100"
      >
        <FontAwesomeIcon icon={faTimes} className="w-10 h-10" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh]  p-4 overflow-y-auto scrollbar-hide"
      >
        <h2 className="text-xl font-semibold mb-4 text-center">Booking Details</h2>

        {/* Personal Info */}
        <div className="space-y-3 mb-6">
          <h3 className="font-semibold text-gray-700">Personal Information</h3>
          <p><FontAwesomeIcon icon={faUser} /> {booking.fullName}</p>
          <p><FontAwesomeIcon icon={faEnvelope} /> {booking.email}</p>
          <p><FontAwesomeIcon icon={faPhone} /> {booking.phone}</p>
          <p><FontAwesomeIcon icon={faIdCard} /> {booking.cnicNumber}</p>
        </div>

        {/* Vehicle Condition */}
        <div className="space-y-3 mb-6">
          <h3 className="font-semibold text-gray-700">Vehicle Condition</h3>
          <p><FontAwesomeIcon icon={faTachometerAlt} /> Meter: {booking.currentMeterReading} km</p>

          {/* Vehicle Photos */}
          {vehicleConditionPhotos.length > 0 ? (
            <div className="flex gap-2 flex-wrap">
              {vehicleConditionPhotos.map((photo: File, i: number) => (
                <Image
                  key={i}
                  src={URL.createObjectURL(photo)}
                  alt="Vehicle Photo"
                  className="w-24 h-24 object-cover rounded"
                />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No vehicle photos uploaded.</p>
          )}

          {/* Vehicle Video */}
          {booking.vehicleConditionVideo ? (
            <video
              src={URL.createObjectURL(booking.vehicleConditionVideo)}
              controls
              className="w-full max-h-60 rounded mt-2"
            />
          ) : (
            <p className="text-gray-400">No vehicle video uploaded.</p>
          )}

          {/* Vehicle Defects */}
          {vehicleDefects.length > 0 ? (
            <div>
              <h4 className="font-medium">Defects:</h4>
              {vehicleDefects.map((defect: Defect, i: number) => (
                <div key={i} className="ml-4 mb-2">
                  <p>- {defect.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {defect.images && defect.images.length > 0 ? (
                      defect.images.map((img: File, j: number) => (
                        <Image
                          key={j}
                          src={URL.createObjectURL(img)}
                          alt="Defect"
                          className="w-20 h-20 object-cover rounded"
                        />
                      ))
                    ) : (
                      <p className="text-gray-400 ml-2">No images for this defect.</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No defects reported.</p>
          )}
        </div>

        {/* Booking & Payment */}
        <div className="space-y-3 mb-6">
          <h3 className="font-semibold text-gray-700">Booking & Payment</h3>
          <p><FontAwesomeIcon icon={faCar} /> Rental Type: {booking.rentalType}</p>
          <p><FontAwesomeIcon icon={faCar} /> Driver Type: {booking.driverType}</p>
          {driver && (
            <div className="ml-4 text-sm">
              <p>Driver: {driver.name}</p>
              <p>Phone: {driver.phone}</p>
              <p>Experience: {driver.experienceYears} yrs</p>
            </div>
          )}
          <p><FontAwesomeIcon icon={faCalendar} /> Start: {formatDateTime(booking.startDateTime)}</p>
          <p><FontAwesomeIcon icon={faCalendar} /> End: {formatDateTime(booking.endDateTime)}</p>
          <p><FontAwesomeIcon icon={faMapMarkerAlt} /> Destination: {booking.destinationLocation}</p>
          <p><FontAwesomeIcon icon={faCreditCard} /> Payment: {booking.paymentMethod}</p>
          <p><FontAwesomeIcon icon={faDollarSign} /> Discount: {booking.discount}</p>
          <p><FontAwesomeIcon icon={faDollarSign} /> Additional Charges: {booking.additionalCharges}</p>
          <p><FontAwesomeIcon icon={faDollarSign} /> Total Price: {booking.totalPrice}</p>
          {booking.notes && <p>Notes: {booking.notes}</p>}
        </div>

        {/* Guarantor */}
        {booking.hasGuarantor ? (
          <div className="space-y-3 mb-6">
            <h3 className="font-semibold text-gray-700">Guarantor</h3>
            <p>Name: {booking.guarantorName}</p>
            <p>Phone: {booking.guarantorPhone}</p>
            <p>CNIC: {booking.guarantorCNIC}</p>
            <p>Relation: {booking.guarantorDetails}</p>
            {booking.guarantorCNICFront ? (
              <Image
                src={URL.createObjectURL(booking.guarantorCNICFront)}
                alt="Guarantor CNIC Front"
                className="w-32 rounded"
              />
            ) : <p className="text-gray-400">No CNIC front uploaded</p>}
            {booking.guarantorCNICBack ? (
              <Image
                src={URL.createObjectURL(booking.guarantorCNICBack)}
                alt="Guarantor CNIC Back"
                className="w-32 rounded"
              />
            ) : <p className="text-gray-400">No CNIC back uploaded</p>}
          </div>
        ) : (
          <p className="text-gray-400 mb-6">No guarantor provided.</p>
        )}

      </div>
    </div>
  );
}
