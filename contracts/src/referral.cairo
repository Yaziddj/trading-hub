use starknet::ContractAddress;

#[starknet::contract]
mod Referral {
    use starknet::{ContractAddress, get_caller_address};

    #[storage]
    struct Storage {
        referral_codes: LegacyMap<ContractAddress, felt252>,
        referred_by: LegacyMap<ContractAddress, ContractAddress>,
        referrer_bonus: LegacyMap<ContractAddress, u256>,
        total_bonuses: u256,
    }

    #[event]
    #[derive(Drop, starknet::Event)]
    enum Event {
        ReferralCreated: ReferralCreated,
        ReferralBonus: ReferralBonus,
    }

    #[derive(Drop, starknet::Event)]
    struct ReferralCreated {
        user: ContractAddress,
        code: felt252,
    }

    #[derive(Drop, starknet::Event)]
    struct ReferralBonus {
        referrer: ContractAddress,
        bonus: u256,
    }

    #[external(v0)]
    fn create_referral_code(ref self: ContractState, code: felt252) {
        let user = get_caller_address();
        self.referral_codes.write(user, code);
        self.emit(ReferralCreated { user, code });
    }

    #[external(v0)]
    fn use_referral_code(ref self: ContractState, referrer: ContractAddress) {
        let user = get_caller_address();
        self.referred_by.write(user, referrer);
    }

    #[external(v0)]
    fn add_referral_bonus(ref self: ContractState, referrer: ContractAddress, bonus: u256) {
        let current_bonus = self.referrer_bonus.read(referrer);
        self.referrer_bonus.write(referrer, current_bonus + bonus);
        self.total_bonuses.write(self.total_bonuses.read() + bonus);
        self.emit(ReferralBonus { referrer, bonus });
    }

    #[external(v0)]
    fn get_referral_bonus(self: @ContractState, referrer: ContractAddress) -> u256 {
        self.referrer_bonus.read(referrer)
    }

    #[external(v0)]
    fn get_referred_by(self: @ContractState, user: ContractAddress) -> ContractAddress {
        self.referred_by.read(user)
    }
}