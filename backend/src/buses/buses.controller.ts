import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { BusesService } from './buses.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Buses')
@Controller('buses')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BusesController {
  constructor(private readonly busesService: BusesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all active buses' })
  @ApiResponse({ status: 200, description: 'Buses retrieved successfully' })
  async findAll() {
    return this.busesService.findAll();
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby buses' })
  @ApiResponse({ status: 200, description: 'Nearby buses retrieved' })
  async findNearby(
    @Query('latitude') latitude: number,
    @Query('longitude') longitude: number,
    @Query('radius') radius: number = 5,
  ) {
    return this.busesService.findNearby(latitude, longitude, radius);
  }

  @Get('route/:routeId')
  @ApiOperation({ summary: 'Get buses by route' })
  @ApiResponse({ status: 200, description: 'Route buses retrieved' })
  async findByRoute(@Param('routeId') routeId: string) {
    return this.busesService.findByRoute(routeId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get bus by ID' })
  @ApiResponse({ status: 200, description: 'Bus retrieved' })
  @ApiResponse({ status: 404, description: 'Bus not found' })
  async findById(@Param('id') id: string) {
    return this.busesService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create new bus (Admin only)' })
  @ApiResponse({ status: 201, description: 'Bus created successfully' })
  async create(@Body() createBusDto: any) {
    return this.busesService.create(createBusDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update bus (Admin only)' })
  @ApiResponse({ status: 200, description: 'Bus updated successfully' })
  async update(@Param('id') id: string, @Body() updateBusDto: any) {
    return this.busesService.update(id, updateBusDto);
  }

  @Put(':id/location')
  @ApiOperation({ summary: 'Update bus location' })
  @ApiResponse({ status: 200, description: 'Location updated successfully' })
  async updateLocation(
    @Param('id') id: string,
    @Body() locationDto: { latitude: number; longitude: number },
  ) {
    return this.busesService.updateLocation(
      id,
      locationDto.latitude,
      locationDto.longitude,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete bus (Admin only)' })
  @ApiResponse({ status: 200, description: 'Bus deleted successfully' })
  async remove(@Param('id') id: string) {
    await this.busesService.remove(id);
    return { message: 'Bus deleted successfully' };
  }
}
