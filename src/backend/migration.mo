import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
  type Submission = {
    firstName : Text;
    lastName : Text;
    phone : Text;
    address : Text;
    language : Text;
  };

  type ContactInfo = {
    address : Text;
    phone : Text;
    email : Text;
  };

  type OldActor = {
    nextId : Nat;
    submissions : Map.Map<Nat, Submission>;
  };

  type NewActor = {
    nextId : Nat;
    submissions : Map.Map<Nat, Submission>;
    contactInfo : ContactInfo;
  };

  public func run(old : OldActor) : NewActor {
    {
      old with
      contactInfo = {
        address = "";
        phone = "";
        email = "";
      };
    };
  };
};
