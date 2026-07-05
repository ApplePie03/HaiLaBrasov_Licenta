from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.by import By
from helpers import login_as

def test_aprobare_eveniment(driver):
    login_as(driver, "stratulat.raducu@yahoo.com", "ionutradu")
    
    wait = WebDriverWait(driver, 5)
    wait.until(EC.visibility_of_element_located((By.LINK_TEXT, "Moderare"))).click()
    
    assert "http://localhost:5173/admin" in driver.current_url
    
    driver.find_element(By.XPATH, "//*[@id='root']/div/div/main/div[2]/section/div/div[1]/div/div[2]/div[1]/div[2]/button[1]").click()
    notification = wait.until(EC.visibility_of_element_located((By.ID, "notification")))
    
    assert notification.text == "Eveniment aprobat cu succes!"
    

    
    
    
    