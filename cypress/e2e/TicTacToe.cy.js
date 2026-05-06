describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  });

  it('oldalLetezikE', function() {});
});

it('Divek ellenorzese', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  cy.get('.elem').should('have.length', 9)
  
});

it('ElsoX', function() {
   cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
   cy.get('.elem').eq(0).click();
   cy.get('.elem').eq(0).should('contain', 'X');
});

it('ElsoXmasodikO', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  for (let index = 0; index <6;index++){
    if(index % 2 == 0){
      cy.get('.elem').eq(index).click();
      cy.get('.elem').eq(index).should('contain','X')
    }else{
      cy.get('.elem').eq(index).click();
      cy.get('.elem').eq(index).should('contain','O')
      
    }
  }
});

it('sameClick', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  cy.get('.elem').eq(0).click();
  cy.get('.elem').eq(0).should('contain', 'X');
  cy.get('.elem').eq(0).click();
  cy.get('.elem').eq(0).should('contain', 'X');
  
});

it('GyozelemTeszt', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  cy.get('.elem').eq(0).click();
  cy.get('.elem').eq(3).click();
  cy.get('.elem').eq(2).click();
  cy.get('.elem').eq(4).click();
  cy.on('window:alert', (str) => {
    expect(str).to.equal('A győztes: X');
  });
  
  cy.get('.elem').eq(1).click();
});

it('FuggolegesGyozelem', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').eq(0).click();
    cy.get('.elem').eq(1).click();
    cy.get('.elem').eq(3).click();
    cy.get('.elem').eq(2).click();
    cy.on('window:alert', (str) => {
      expect(str).to.equal('A győztes: X');
    });
    
    cy.get('.elem').eq(6).click();
});

it('atlosGyozelem', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  for (let index = 0; index <9;index++){
      if(index % 2 == 0){
      cy.get('.elem').eq(index).click();
      }
      
  cy.on('window:alert', (str) => {
        expect(str).to.equal('A győztes: X');
  })
}
});

it('OAtloGyozelem', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
  cy.get('.elem').eq(1).click();
  cy.get('.elem').eq(0).click();
  cy.get('.elem').eq(3).click();
  cy.get('.elem').eq(4).click();
  cy.get('.elem').eq(5).click();
  cy.on('window:alert', (str) => {
        expect(str).to.equal('A győztes: O');
      });
      
      cy.get('.elem').eq(8).click();
});

it('Ovizszintes', function() {
   cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
    cy.get('.elem').eq(4).click();
    cy.get('.elem').eq(0).click();
    cy.get('.elem').eq(5).click();
    cy.get('.elem').eq(1).click();
    cy.get('.elem').eq(8).click();
    cy.on('window:alert', (str) => {
      expect(str).to.equal('A győztes: O');
    });
    
    cy.get('.elem').eq(2).click();
}); 

it('OFuggoleges', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
      cy.get('.elem').eq(1).click();
      cy.get('.elem').eq(0).click();
      cy.get('.elem').eq(4).click();
      cy.get('.elem').eq(3).click();
      cy.get('.elem').eq(5).click();
      cy.on('window:alert', (str) => {
        expect(str).to.equal('A győztes: O');
      });
      
      cy.get('.elem').eq(6).click();
});

it('Dontetlen', function() {
  cy.visit('https://hrvthlevi.github.io/tictactoeJS--260326/')
      cy.get('.elem').eq(0).click();
      cy.get('.elem').eq(1).click();
      cy.get('.elem').eq(2).click();
      cy.get('.elem').eq(4).click();
      cy.get('.elem').eq(3).click();
      cy.get('.elem').eq(5).click();
      cy.get('.elem').eq(7).click();
      cy.get('.elem').eq(6).click();
  
      cy.on('window:alert', (str) => {
        expect(str).to.equal('A játék döntetlen!');
      });
      
      cy.get('.elem').eq(8).click();
});