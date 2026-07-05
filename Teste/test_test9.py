from selenium.webdriver.common.by import By

def test_test9(driver):
    driver.get("https://the-internet.herokuapp.com/iframe")
    iframe_id = driver.find_element(By.ID, "mce_0_ifr")
    driver.switch_to.frame(iframe_id)
    iframe_field = driver.find_element(By.ID, "tinymce")
    iframe_field.clear()
    iframe_field.send_keys("Am invatat Selenium!")

    assert iframe_field.text == "Am invatat Selenium!"

    driver.switch_to.default_content()

    assert driver.find_element(By.CSS_SELECTOR, "h3").text == "An iFrame containing"
    print("Testul a trecut cu succes")
