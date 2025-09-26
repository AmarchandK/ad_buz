import 'package:flutter/material.dart';
import 'package:google_maps_flutter/google_maps_flutter.dart';
import '../../../../core/constants/app_constants.dart';

class MapWidget extends StatefulWidget {
  const MapWidget({super.key});

  @override
  State<MapWidget> createState() => _MapWidgetState();
}

class _MapWidgetState extends State<MapWidget> {
  final Set<Marker> _markers = {};
  final Set<Polyline> _polylines = {};

  // Mock data - in real app, this would come from API
  static const LatLng _center =
      LatLng(23.0225, 72.5714); // Ahmedabad coordinates
  static const LatLng _busLocation = LatLng(23.0235, 72.5724);
  static const LatLng _busStop = LatLng(23.0245, 72.5734);

  @override
  void initState() {
    super.initState();
    _initializeMarkers();
    _initializePolylines();
  }

  void _initializeMarkers() {
    _markers.addAll([
      Marker(
        markerId: const MarkerId('bus'),
        position: _busLocation,
        icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueYellow),
        infoWindow: const InfoWindow(
          title: 'Bus No. 1',
          snippet: 'Arriving in 10 min',
        ),
      ),
      Marker(
        markerId: const MarkerId('bus_stop'),
        position: _busStop,
        icon: BitmapDescriptor.defaultMarkerWithHue(BitmapDescriptor.hueRed),
        infoWindow: const InfoWindow(
          title: 'Bus Stop',
          snippet: 'Your destination',
        ),
      ),
    ]);
  }

  void _initializePolylines() {
    _polylines.add(
      const Polyline(
        polylineId: PolylineId('route'),
        points: [
          _busLocation,
          _busStop,
        ],
        color: Color(AppConstants.primaryColorValue),
        width: 4,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return GoogleMap(
      onMapCreated: (GoogleMapController controller) {
        // Map controller can be used for future functionality
      },
      initialCameraPosition: const CameraPosition(
        target: _center,
        zoom: 15.0,
      ),
      markers: _markers,
      polylines: _polylines,
      myLocationEnabled: true,
      myLocationButtonEnabled: false,
      zoomControlsEnabled: false,
      mapToolbarEnabled: false,
    );
  }
}
