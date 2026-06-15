//  Tajuk 
describe('Ujian Sistem Profil Pelajar', () => {

  //  Sub-tajuk 
  it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {
    
    // Layari halaman fail index.html
    cy.visit('index.html'); 

    //  Masukkan nama pelajar
    cy.get('#namaPelajar').type('Ahmad Danial');

    // senarai dropdown
    cy.get('#programPelajar').select('Perisian');

    //  alamat e-mel
    cy.get('#emelPelajar').type('danial@student.edu.my');

    // Klik butang Papar Maklumat
    cy.get('#btnPapar').click();

    //  Mklumat yg betul
    cy.get('#outputBox').should('be.visible');
    cy.get('#resNama').should('have.text', 'Ahmad Danial');
    cy.get('#resProgram').should('have.text', 'Perisian');
    cy.get('#resEmel').should('have.text', 'danial@student.edu.my');
  });

});