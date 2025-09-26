import 'package:flutter/material.dart';
import '../../../../core/constants/app_constants.dart';

class StatsCards extends StatelessWidget {
  const StatsCards({super.key});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: _buildStatCard(
            title: 'Total Revenue',
            value: '₹45,230',
            change: '+12.5%',
            isPositive: true,
            icon: Icons.attach_money,
            color: const Color(AppConstants.successColorValue),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: _buildStatCard(
            title: 'Active Users',
            value: '1,234',
            change: '+8.2%',
            isPositive: true,
            icon: Icons.people,
            color: const Color(AppConstants.primaryColorValue),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: _buildStatCard(
            title: 'Bus Trips',
            value: '456',
            change: '-2.1%',
            isPositive: false,
            icon: Icons.directions_bus,
            color: const Color(AppConstants.warningColorValue),
          ),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: _buildStatCard(
            title: 'Avg. Rating',
            value: '4.2',
            change: '+0.3',
            isPositive: true,
            icon: Icons.star,
            color: const Color(AppConstants.primaryColorValue),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard({
    required String title,
    required String value,
    required String change,
    required bool isPositive,
    required IconData icon,
    required Color color,
  }) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(AppConstants.defaultPadding),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Icon(icon, color: color, size: 24),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 8,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: isPositive
                        ? const Color(
                            AppConstants.successColorValue,
                          ).withOpacity(0.1)
                        : const Color(
                            AppConstants.errorColorValue,
                          ).withOpacity(0.1),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text(
                    change,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: isPositive
                          ? const Color(AppConstants.successColorValue)
                          : const Color(AppConstants.errorColorValue),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Text(
              value,
              style: const TextStyle(
                fontSize: 24,
                fontWeight: FontWeight.bold,
                color: Color(AppConstants.textColorValue),
              ),
            ),
            const SizedBox(height: 4),
            Text(
              title,
              style: TextStyle(fontSize: 14, color: Colors.grey[600]),
            ),
          ],
        ),
      ),
    );
  }
}
