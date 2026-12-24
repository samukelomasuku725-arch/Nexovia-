import { Track } from '../types';
import { MECHANICAL_FITTING_TRACK } from './tradeFittingData';
import { WELDING_TRACK } from './tradeWeldingData';
import { BOILERMAKER_TRACK } from './tradeBoilermakerData';
import { MOTOR_DIESEL_TRACK } from './tradeMotorDieselData';

export const TRADE_TRACKS: Track[] = [
  MECHANICAL_FITTING_TRACK,
  WELDING_TRACK,
  BOILERMAKER_TRACK,
  MOTOR_DIESEL_TRACK
];
