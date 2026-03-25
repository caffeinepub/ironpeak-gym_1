import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Migration "migration";

(with migration = Migration.run)
actor {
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

  module Submission {
    public func compare(s1 : Submission, s2 : Submission) : Order.Order {
      switch (s1.lastName.compare(s2.lastName)) {
        case (#equal) { s1.firstName.compare(s2.firstName) };
        case (result) { result };
      };
    };
  };

  var nextId = 0;
  let submissions = Map.empty<Nat, Submission>();

  var contactInfo : ContactInfo = {
    address = "";
    phone = "";
    email = "";
  };

  public shared ({ caller }) func submit(details : Submission) : async Nat {
    let id = nextId;
    submissions.add(id, details);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };

  public shared ({ caller }) func deleteSubmission(id : Nat) : async Bool {
    switch (submissions.get(id)) {
      case (null) { false };
      case (_) {
        submissions.remove(id);
        true;
      };
    };
  };

  public query ({ caller }) func getContactInfo() : async ContactInfo {
    contactInfo;
  };

  public shared ({ caller }) func setContactInfo(info : ContactInfo) : async () {
    contactInfo := info;
  };
};
