import 'package:flutter/material.dart';
import '../../../../core/constants/app_constants.dart';

class RecentActivities extends StatelessWidget {
  const RecentActivities({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(AppConstants.defaultPadding),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Recent Activities',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            ...List.generate(
              5,
              (index) => _buildActivityItem(
                title: _getActivityTitle(index),
                subtitle: _getActivitySubtitle(index),
                time: _getActivityTime(index),
                icon: _getActivityIcon(index),
                color: _getActivityColor(index),
              ),
            ),
            const SizedBox(height: 16),
            Center(
              child: TextButton(
                onPressed: () {
                  // View all activities
                },
                child: const Text('View All Activities'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActivityItem({
    required String title,
    required String subtitle,
    required String time,
    required IconData icon,
    required Color color,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: color.withOpacity(0.1),
              shape: BoxShape.circle,
            ),
            child: Icon(icon, color: color, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  title,
                  style: const TextStyle(
                    fontSize: 14,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                Text(
                  subtitle,
                  style: TextStyle(fontSize: 12, color: Colors.grey[600]),
                ),
              ],
            ),
          ),
          Text(time, style: TextStyle(fontSize: 12, color: Colors.grey[500])),
        ],
      ),
    );
  }

  String _getActivityTitle(int index) {
    final titles = [
      'New user registered',
      'Bus route updated',
      'Payment processed',
      'Bus location updated',
      'System maintenance completed',
    ];
    return titles[index];
  }

  String _getActivitySubtitle(int index) {
    final subtitles = [
      'John Doe joined the platform',
      'Route 1 schedule modified',
      '₹50.00 wallet recharge',
      'Bus #123 reached stop 5',
      'Database optimization finished',
    ];
    return subtitles[index];
  }

  String _getActivityTime(int index) {
    final times = [
      '2 min ago',
      '15 min ago',
      '1 hour ago',
      '2 hours ago',
      '3 hours ago',
    ];
    return times[index];
  }

  IconData _getActivityIcon(int index) {
    final icons = [
      Icons.person_add,
      Icons.route,
      Icons.payment,
      Icons.location_on,
      Icons.build,
    ];
    return icons[index];
  }

  Color _getActivityColor(int index) {
    final colors = [
      const Color(AppConstants.successColorValue),
      const Color(AppConstants.primaryColorValue),
      const Color(AppConstants.successColorValue),
      const Color(AppConstants.warningColorValue),
      const Color(AppConstants.primaryColorValue),
    ];
    return colors[index];
  }
}
