import 'package:flutter/material.dart';
import '../../../../core/constants/app_constants.dart';

class BusInfoCard extends StatelessWidget {
  const BusInfoCard({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: AppConstants.cardElevation,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(AppConstants.borderRadius),
      ),
      child: Padding(
        padding: const EdgeInsets.all(AppConstants.defaultPadding),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            // Route Header
            Row(
              children: [
                const Icon(
                  Icons.directions_bus,
                  color: Color(AppConstants.primaryColorValue),
                  size: 24,
                ),
                const SizedBox(width: 8),
                const Expanded(
                  child: Text(
                    'Route No. 1 (in 10 min)',
                    style: TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.keyboard_arrow_down),
                  onPressed: () {
                    // Expand/collapse details
                  },
                ),
              ],
            ),

            const SizedBox(height: 16),

            // Next Bus Times
            const Text(
              'Next Bus time',
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w500,
                color: Colors.grey,
              ),
            ),

            const SizedBox(height: 8),

            _buildBusTimeRow('Shahibaug to Campus', '06:00 AM'),
            _buildBusTimeRow('Campus to Shahibaug', '06:00 AM'),

            const SizedBox(height: 16),

            // View Details Button
            SizedBox(
              width: double.infinity,
              child: ElevatedButton(
                onPressed: () {
                  // Navigate to bus details
                },
                child: const Text('View Bus Details'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildBusTimeRow(String route, String time) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(
            route,
            style: const TextStyle(
              fontSize: 14,
              color: Color(AppConstants.textColorValue),
            ),
          ),
          Text(
            time,
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w500,
              color: Color(AppConstants.textColorValue),
            ),
          ),
        ],
      ),
    );
  }
}
