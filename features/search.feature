Feature: Movie theater seat reservations
Scenario: Booking a seat in VIP hall
  Given the user opens the cinema booking page "http://qamid.tmweb.ru/client/index.php"
  When the user selects tomorrow's date
  And the user chooses the VIP hall "[data-seance-id='223']"
  And the user selects any free seat
  And the user clicks the booking button ".acceptin-button"
  Then the selected seat ".ticket__chairs" should be shown in the ticket
  And the booking code button ".acceptin-button" must have text "Получить код бронирования"

Scenario: Booking a seat in Modern hall
  Given the user opens the cinema booking page "http://qamid.tmweb.ru/client/index.php"
  When the user selects tomorrow's date
  And the user chooses the Modern hall "[data-seance-id='225']"
  And the user selects any free seat
  And the user clicks the booking button ".acceptin-button"
  Then the selected seat ".ticket__chairs" should be shown in the ticket
  And the booking code button ".acceptin-button" must have text "Получить код бронирования"

  Scenario: Trying to book an already taken seat
  Given the user opens the cinema booking page "http://qamid.tmweb.ru/client/index.php"
  When the user selects tomorrow's date
  And the user books a seat in the Modern hall "[data-seance-id='225']"
  And the user tries to book the same seat again
  Then the booking button ".acceptin-button" should be disabled

