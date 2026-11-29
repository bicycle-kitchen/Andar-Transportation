// Reads the editable YAML files in src/content/ so pages can use them.
import { parse } from 'yaml';
import settingsYml from '../content/settings.yml?raw';
import faqYml from '../content/faq.yml?raw';

export const settings = parse(settingsYml);
export const faqs = parse(faqYml).questions;
import ratesYml from '../content/rates.yml?raw';
export const rates = parse(ratesYml);
