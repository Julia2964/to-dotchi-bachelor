# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 04.05.2025

### Added
- firebase and react
- dockerfile
- postgresql dependency
- init.sql file
- changelog

### Changed
- description in readme

## [0.2.0] - 25.05.2025

### Added
- login and register with firebase
- privateRoute and AuthContext
- linked login with db
- todo list with is-done check
- sprites

### Changed
- db table for todos 

### Fixed
- display of due date


## [0.3.0] - 04.06.2025

### Added
- shop modal 
- display of items in the shop
- handling of buy button
- item saving in closet (db)

### Fixed
- import bug


## [0.4.0] - 30.06.2025

### Added
- coin display to frontend
- reward system for completing to-dos
- usage of docker with docker-compose
- java web tokens
- security configuration
- closet and (un)dress functionality

### Fixed
- project structure
- split homepage into several components
- redirect to home
- missing authorization header

### Changed
- larger to-dotchi frame
- deleted init.sql and outsourced insert commands
- look of login and homepage


## [1.0.0] - 27.07.2025

### Added
- Reset button for dev purposes
- Background images to closet and shop
- New Items to the shop
- Display of to-dotchi name
- Logout button
- Animation for eating and drinking
- CI/CD build stage
- Testuser

### Fixed
- Security configuration
- Moodbar timestamps
- Usage of JWT
- Background image display issue

### Changed
- Removed alerts used for dev purposes
- User now recieve detailed feedback at login/registration
- Style of buttons