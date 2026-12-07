Feature: PanaFera excursions copy
  As a traveler
  I want to read PanaFera's excursion recommendations as plain text
  So the information is easy to scan without promotional tiles

  @panafera-copy
  Scenario Outline: Excursion recommendations appear below the catalog as one paragraph
    Given I open the PanaFera tours page in locale "<locale>"
    Then the PanaFera recommendations should appear after the catalog as one text paragraph without tiles

    Examples:
      | locale |
      | ru     |
      | en     |
      | pl     |
      | fr     |
      | ua     |
      | de     |
      | es     |
