# Flight Status Board

## Overview

This project is a Flight Status Board application built using Angular 22. It displays the next 10 upcoming flights, allows users to filter flights by status and destination, and automatically refreshes the flight data every 10 seconds.

## Features

- Display the next 10 flights sorted by arrival time
- Filter flights by status (All, On Time, Delayed, Cancelled)
- Search flights by destination
- Automatic refresh every 10 seconds
- State management using NGXS
- Reactive UI using Angular Signals
- Responsive and modular component design
- Mock flight data loaded from a local JSON file

## Technologies

- Angular 22
- TypeScript
- NGXS
- Angular Signals
- RxJS
- HTML & CSS

## Project Structure

src/
├── app/
│   ├── core/
│   ├── features/
│   └── store/
└── assets/

## Getting Started

### Install dependencies

npm install

### Start the application

ng serve

Open your browser and navigate to:

http://localhost:4200

## Running Tests

ng test

## Performance Considerations

The application is designed with performance in mind:

- Uses Angular Signals for efficient UI updates
- Uses OnPush change detection
- Flight data is sorted once in the NGXS state
- Displays only the first 10 matching flights
- Uses a modular component architecture for better maintainability

## Future Improvements

- Connect to a real backend API
- Add pagination or virtual scrolling for very large datasets
- Add authentication and user roles
- Improve unit test coverage