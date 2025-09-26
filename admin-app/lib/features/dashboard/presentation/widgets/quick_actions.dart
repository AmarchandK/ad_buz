import 'package:flutter/material.dart';
import '../../../../core/constants/app_constants.dart';

class QuickActions extends StatelessWidget {
  const QuickActions({super.key});

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(AppConstants.defaultPadding),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Quick Actions',
              style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 16),
            GridView.count(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              crossAxisCount: 2,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              childAspectRatio: 2.5,
              children: [
                _buildActionButton(
                  title: 'Add Bus',
                  icon: Icons.directions_bus,
                  color: const Color(AppConstants.primaryColorValue),
                  onTap: () {
                    // Add new bus
                  },
                ),
                _buildActionButton(
                  title: 'Create Route',
                  icon: Icons.route,
                  color: const Color(AppConstants.successColorValue),
                  onTap: () {
                    // Create new route
                  },
                ),
                _buildActionButton(
                  title: 'Manage Users',
                  icon: Icons.people,
                  color: const Color(AppConstants.warningColorValue),
                  onTap: () {
                    // Manage users
                  },
                ),
                _buildActionButton(
                  title: 'View Reports',
                  icon: Icons.analytics,
                  color: const Color(AppConstants.primaryColorValue),
                  onTap: () {
                    // View reports
                  },
                ),
                _buildActionButton(
                  title: 'Send Notification',
                  icon: Icons.notifications,
                  color: const Color(AppConstants.successColorValue),
                  onTap: () {
                    // Send notification
                  },
                ),
                _buildActionButton(
                  title: 'System Settings',
                  icon: Icons.settings,
                  color: const Color(AppConstants.warningColorValue),
                  onTap: () {
                    // System settings
                  },
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActionButton({
    required String title,
    required IconData icon,
    required Color color,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(AppConstants.borderRadius),
      child: Container(
        decoration: BoxDecoration(
          color: color.withOpacity(0.1),
          borderRadius: BorderRadius.circular(AppConstants.borderRadius),
          border: Border.all(color: color.withOpacity(0.3), width: 1),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: color, size: 20),
            const SizedBox(width: 8),
            Text(
              title,
              style: TextStyle(
                color: color,
                fontSize: 12,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
