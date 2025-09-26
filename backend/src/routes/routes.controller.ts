import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { RoutesService } from './routes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Routes')
@Controller('routes')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class RoutesController {
  constructor(private readonly routesService: RoutesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all active routes' })
  @ApiResponse({ status: 200, description: 'Routes retrieved successfully' })
  async findAll() {
    return this.routesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get route by ID' })
  @ApiResponse({ status: 200, description: 'Route retrieved' })
  @ApiResponse({ status: 404, description: 'Route not found' })
  async findById(@Param('id') id: string) {
    return this.routesService.findById(id);
  }

  @Get('number/:routeNumber')
  @ApiOperation({ summary: 'Get route by number' })
  @ApiResponse({ status: 200, description: 'Route retrieved' })
  @ApiResponse({ status: 404, description: 'Route not found' })
  async findByNumber(@Param('routeNumber') routeNumber: string) {
    return this.routesService.findByNumber(routeNumber);
  }

  @Get(':id/fare')
  @ApiOperation({ summary: 'Calculate fare for route' })
  @ApiResponse({ status: 200, description: 'Fare calculated' })
  async calculateFare(
    @Param('id') id: string,
    @Body('distance') distance: number,
  ) {
    const fare = await this.routesService.calculateFare(id, distance);
    return { fare };
  }

  @Get(':id/next-bus')
  @ApiOperation({ summary: 'Get next bus time for route' })
  @ApiResponse({ status: 200, description: 'Next bus time retrieved' })
  async getNextBusTime(@Param('id') id: string) {
    const nextBusTime = await this.routesService.getNextBusTime(id);
    return { nextBusTime };
  }

  @Post()
  @ApiOperation({ summary: 'Create new route (Admin only)' })
  @ApiResponse({ status: 201, description: 'Route created successfully' })
  async create(@Body() createRouteDto: any) {
    return this.routesService.create(createRouteDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update route (Admin only)' })
  @ApiResponse({ status: 200, description: 'Route updated successfully' })
  async update(@Param('id') id: string, @Body() updateRouteDto: any) {
    return this.routesService.update(id, updateRouteDto);
  }

  @Post(':id/stops/:stopId')
  @ApiOperation({ summary: 'Add stop to route (Admin only)' })
  @ApiResponse({ status: 200, description: 'Stop added to route' })
  async addStop(@Param('id') id: string, @Param('stopId') stopId: string) {
    return this.routesService.addStop(id, stopId);
  }

  @Delete(':id/stops/:stopId')
  @ApiOperation({ summary: 'Remove stop from route (Admin only)' })
  @ApiResponse({ status: 200, description: 'Stop removed from route' })
  async removeStop(@Param('id') id: string, @Param('stopId') stopId: string) {
    return this.routesService.removeStop(id, stopId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete route (Admin only)' })
  @ApiResponse({ status: 200, description: 'Route deleted successfully' })
  async remove(@Param('id') id: string) {
    await this.routesService.remove(id);
    return { message: 'Route deleted successfully' };
  }
}
