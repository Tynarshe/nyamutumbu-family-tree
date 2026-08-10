export type FamilyNode = {
  name: string;
  kind: "branch" | "partner" | "person";
  children: FamilyNode[];
};

const person = (name: string): FamilyNode => ({ name, kind: "person", children: [] });
const branch = (name: string, children: FamilyNode[] = []): FamilyNode => ({
  name,
  kind: "branch",
  children,
});
const partner = (name: string, children: FamilyNode[] = []): FamilyNode => ({
  name,
  kind: "partner",
  children,
});

export const familyRoot: FamilyNode = branch("Sekuru Nyamutumbu", [
  partner("Gogo Rusere (Alice)", [
    branch("Sydney", [
      partner("Spouse (name TBC)", [
        branch("Sidion", [
          partner("Faustinah", [
            person("Solinda"),
            person("Samantha"),
            person("Sarah"),
            person("Shannon"),
          ]),
        ]),
        branch("Sidwell", [
          partner("Spouse (name TBC)", [person("Patience"), person("Hazvinei")]),
        ]),
        branch("Sidson", [
          partner("Spouse (name TBC)", [
            person("Ayson"),
            person("Vinny"),
            person("Kudzie"),
          ]),
        ]),
        branch("Sydney", [
          partner("Mai Tino", [person("Tino"), person("Takudzwa"), person("Swema")]),
        ]),
        branch("Sosonia", [
          partner("Mr Mapfumo", [person("Kurai"), person("Tsitsi")]),
        ]),
        branch("Sirene", [
          partner("Partner (name TBC)", [person("Max"), person("Mike"), person("Mimi")]),
        ]),
        branch("Susan", [
          partner("Partner (name TBC)", [
            person("Panashe"),
            person("Anesu"),
            person("Kelvina"),
            person("Kelly"),
          ]),
        ]),
        person("Tichaona"),
        person("Sandra"),
        person("Sylvia"),
      ]),
    ]),
    branch("Naison", [
      partner("Spouse (name TBC)", [
        person("Alice"),
        person("Erinesa"),
        person("Loveness"),
        person("Martha"),
        person("Edna"),
        person("Munyaradzi"),
        person("Chinhamo"),
        person("Enia"),
        person("Tsitsi"),
        person("Tafadzwa"),
        person("Tendai"),
        person("Tatenda"),
        person("Chipo"),
        person("Tonderai"),
        person("Ephraim"),
        person("Nyasha"),
        person("Benhilda"),
        person("Naison"),
      ]),
    ]),
    person("Eniah"),
    branch("Edward", [
      partner("Cagena", [
        branch("Barbra", [
          partner("John", [
            person("Ruvarashe"),
            branch("Richard", [partner("Mtinawa")]),
          ]),
        ]),
        branch("Noel", [
          partner("Patience", [person("Takudzwa")]),
          partner("Letwin", [person("Barbra")]),
          partner("Nessi", [person("Micah"), person("Mya")]),
        ]),
        branch("Moses", [
          partner("Abigail", [person("Tari"), person("Cagena"), person("Joshua")]),
        ]),
        person("Tapiwa"),
      ]),
      partner("Gladys", [
        person("Blessing"),
        person("Monica"),
        person("Edward"),
        person("Edmore"),
      ]),
    ]),
    branch("Tinofa", [
      partner("Georgina", [
        branch("Tanaka", [
          partner("Raymond", [person("Kimberley Chiedza"), person("Michael")]),
        ]),
        branch("Kudza", [
          partner("Spouse (name TBC)", [
            person("Child (name TBC)"),
            person("Child (name TBC)"),
            person("Child (name TBC)"),
          ]),
        ]),
        branch("Pepukai", [
          partner("Tiny", [
            person("Tari"),
            person("Tererai"),
            person("Tanaka"),
            person("Terry"),
          ]),
        ]),
        branch("Farai", [
          partner("Bright", [person("Charlotte"), person("Chris")]),
        ]),
        person("Matifadza"),
      ]),
    ]),
  ]),
  partner("Gogo Rusere 2 (Hazvitaurwe)", [
    branch("Jameson", [
      partner("Joyce", [
        branch("Jameson Jr", [
          partner("Spouse (name TBC)", [
            person("Jimmy"),
            person("Josie"),
            person("Itai"),
          ]),
        ]),
        person("Josie"),
        branch("Josephat", [
          partner("Beulah", [
            person("Kimberley"),
            person("Nigel"),
            person("Natalie"),
            branch("Jackie", [
              partner("Spouse (name TBC)", [person("Kimani"), person("Name TBC")]),
            ]),
          ]),
        ]),
        branch("Daniel", [partner("Spouse (name TBC)", [person("Rufaro")])]),
        branch("Dr Frank", [partner("Partner (name TBC)", [person("Lorraine")])]),
      ]),
    ]),
    branch("Frank", [
      partner("Spouse (name TBC)", [
        person("Francisca"),
        person("Juliet"),
        person("Francis"),
        person("Loice"),
        person("Fradreck"),
        person("Lovejoy"),
        person("Brenda"),
      ]),
    ]),
    branch("Monica", [
      partner("Spouse (name TBC)", [person("Kim"), person("Ropafadzo")]),
    ]),
    branch("Martha", [
      partner("Chasweka", [
        branch("Mildred Dudzai", [
          partner("Spouse (name TBC)", [
            branch("Eddie", [partner("Spouse (name TBC)", [person("Tanatswa")])]),
          ]),
        ]),
        person("Jeoffrey Onias"),
        person("Nicholas"),
        person("Gilbert"),
        person("Gloria"),
      ]),
    ]),
    branch("Hilda", [
      partner("Kavhura", [
        person("Alice"),
        person("Mikah"),
        person("Isdore"),
        person("Bonface"),
        person("Marian"),
        person("Fidelis"),
      ]),
    ]),
  ]),
]);

export const totalKnownNames = 148;
export const totalGenerations = 5;
