import 'package:flutter/material.dart';
import '../../../core/constants/app_constants.dart';

class NotificationsPage extends StatelessWidget {
  const NotificationsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.black),
          onPressed: () {
            Navigator.pop(context);
          },
        ),
        title: const Text(
          'Notifications',
          style: TextStyle(
            color: Colors.black,
            fontSize: 18,
            fontWeight: FontWeight.w600,
          ),
        ),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // New Notifications Section
            const Text(
              'New',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: Colors.black,
              ),
            ),
            const SizedBox(height: 16),

            _buildNotificationItem(
              icon: Icons.location_on,
              iconColor: Colors.green,
              title: 'You reached your college at time.',
            ),
            _buildNotificationItem(
              icon: Icons.access_time,
              iconColor: Colors.green,
              title: 'Your bus is arriving in 5 minus.',
            ),
            _buildNotificationItem(
              icon: Icons.access_time,
              iconColor: Colors.red,
              title: 'Bus is going to be delayed by 15 minus',
            ),
            _buildNotificationItem(
              icon: Icons.send,
              iconColor: Colors.orange,
              title: 'You will reached in 5 minus time.',
            ),

            const SizedBox(height: 32),

            // Earlier Notifications Section
            const Text(
              'Earlier',
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: Colors.black,
              ),
            ),
            const SizedBox(height: 16),

            _buildNotificationItem(
              icon: Icons.access_time,
              iconColor: Colors.red,
              title:
                  'Due to inclement weather conditions, the college bus schedule may be affected. Please check for updates',
            ),
            _buildNotificationItem(
              icon: Icons.access_time,
              iconColor: Colors.green,
              title: 'Your bus is arriving in 5 minus.',
            ),
            _buildNotificationItem(
              icon: Icons.access_time,
              iconColor: Colors.red,
              title: 'Bus is going to be delayed by 15 minus',
            ),
          ],
        ),
      ),
      bottomNavigationBar: Container(
        height: 80,
        decoration: BoxDecoration(
          color: Colors.black,
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.1),
              blurRadius: 10,
              offset: const Offset(0, -2),
            ),
          ],
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceEvenly,
          children: [
            _buildNavItem(Icons.home, 'Home', false),
            _buildNavItem(Icons.directions_bus, 'MyTrail', true),
            _buildNavItem(Icons.search, 'Search', false),
            _buildNavItem(Icons.account_balance_wallet, 'Wallet', false),
          ],
        ),
      ),
    );
  }

  Widget _buildNotificationItem({
    required IconData icon,
    required Color iconColor,
    required String title,
  }) {
    return Container(
      margin: const EdgeInsets.only(bottom: 16),
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withOpacity(0.1),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: iconColor.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(
              icon,
              color: iconColor,
              size: 20,
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              title,
              style: const TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.w500,
                color: Colors.black,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildNavItem(IconData icon, String label, bool isActive) {
    return Column(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        Icon(
          icon,
          color: isActive
              ? const Color(AppConstants.primaryColorValue)
              : Colors.white,
          size: 24,
        ),
        const SizedBox(height: 4),
        Text(
          label,
          style: TextStyle(
            color: isActive
                ? const Color(AppConstants.primaryColorValue)
                : Colors.white,
            fontSize: 12,
            fontWeight: FontWeight.w500,
          ),
        ),
      ],
    );
  }
}
