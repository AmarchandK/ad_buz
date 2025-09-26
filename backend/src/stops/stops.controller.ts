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

import { StopsService } from './stops.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Bus Stops')
@Controller('stops')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class StopsController {
  constructor(private readonly stopsService: StopsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all active bus stops' })
  @ApiResponse({ status: 200, description: 'Bus stops retrieved successfully' })
  async findAll() {
    return this.stopsService.findAll();
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby bus stops' })
  @ApiResponse({ status: 200, description: 'Nearby bus stops retrieved' })
  async findNearby(
    @Query('latitude') latitude: number,
    @Query('longitude') longitude: number,
    @Query('radius') radius: number = 1,
  ) {
    return this.stopsService.findNearby(latitude, longitude, radius);
  }

  @Get('search')
  @ApiOperation({ summary: 'Search bus stops' })
  @ApiResponse({ status: 200, description: 'Search results retrieved' })
  async search(@Query('q') query: string) {
    return this.stopsService.search(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get bus stop by ID' })
  @ApiResponse({ status: 200, description: 'Bus stop retrieved' })
  @ApiResponse({ status: 404, description: 'Bus stop not found' })
  async findById(@Param('id') id: string) {
    return this.stopsService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create new bus stop (Admin only)' })
  @ApiResponse({ status: 201, description: 'Bus stop created successfully' })
  async create(@Body() createStopDto: any) {
    return this.stopsService.create(createStopDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update bus stop (Admin only)' })
  @ApiResponse({ status: 200, description: 'Bus stop updated successfully' })
  async update(@Param('id') id: string, @Body() updateStopDto: any) {
    return this.stopsService.update(id, updateStopDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete bus stop (Admin only)' })
  @ApiResponse({ status: 200, description: 'Bus stop deleted successfully' })
  async remove(@Param('id') id: string) {
    await this.stopsService.remove(id);
    return { message: 'Bus stop deleted successfully' };
  }
}
