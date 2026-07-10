import { expect } from 'chai';
import apiClient from '../client/apiClient.js';

/**
 * Integration test suite demonstrating a chained API workflow:
 *   1. Fetch a Pokemon resource
 *   2. Extract its primary type
 *   3. Fetch the corresponding Type resource
 *   4. Perform deep nested JSON validation on damage relations
 */
describe('PokeAPI - Pokemon Integration', () => {
  const POKEMON_NAME = 'pikachu';

  // Shared state passed between nested describe blocks (set in before hook)
  let pokemonResponse;
  let primaryTypeName;

  describe('Pokemon resource', () => {
    before(async () => {
      // Step 1: fetch the Pokemon by name
      pokemonResponse = await apiClient.get(`/pokemon/${POKEMON_NAME}`);
    });

    it('should return HTTP 200', () => {
      expect(pokemonResponse.status).to.equal(200);
    });

    it('should return the correct Pokemon identity fields', () => {
      const { data } = pokemonResponse;

      expect(data).to.be.an('object');
      expect(data.name).to.equal('pikachu');
      expect(data.id).to.equal(25);
    });

    it('should include a non-empty types array with nested type objects', () => {
      const { types } = pokemonResponse.data;

      expect(types).to.be.an('array').that.is.not.empty;

      // Each entry wraps the actual type in a nested "type" object
      types.forEach((entry) => {
        expect(entry).to.have.property('slot').that.is.a('number');
        expect(entry).to.have.property('type');
        expect(entry.type).to.have.property('name').that.is.a('string');
        expect(entry.type).to.have.property('url').that.is.a('string');
      });

      // Capture the primary type for the chained request in the next describe block
      primaryTypeName = types[0].type.name;
      expect(primaryTypeName).to.equal('electric');
    });
  });

  describe('Type resource (chained from Pokemon)', () => {
    let typeResponse;

    before(async () => {
      // Step 2: use the type extracted from the Pokemon response
      typeResponse = await apiClient.get(`/type/${primaryTypeName}`);
    });

    it('should return HTTP 200', () => {
      expect(typeResponse.status).to.equal(200);
    });

    it('should return the expected type name', () => {
      expect(typeResponse.data.name).to.equal('electric');
    });

    it('should contain a damage_relations object with all relation arrays', () => {
      const { damage_relations } = typeResponse.data;

      expect(damage_relations).to.be.an('object');
      expect(damage_relations).to.have.all.keys(
        'double_damage_from',
        'double_damage_to',
        'half_damage_from',
        'half_damage_to',
        'no_damage_from',
        'no_damage_to',
      );

      // Every relation bucket must be an array (even when empty)
      Object.values(damage_relations).forEach((relation) => {
        expect(relation).to.be.an('array');
      });
    });

    it('should validate double_damage_from entries with deep nested structure', () => {
      const { double_damage_from } = typeResponse.data.damage_relations;

      expect(double_damage_from).to.be.an('array').that.is.not.empty;

      // Each weakness entry is a nested object with name + url
      double_damage_from.forEach((weakness) => {
        expect(weakness).to.include.all.keys('name', 'url');
        expect(weakness.name).to.be.a('string').that.is.not.empty;
        expect(weakness.url).to.match(/^https:\/\/pokeapi\.co\/api\/v2\/type\/\d+\/$/);
      });

      // Electric type is famously weak to Ground — a stable, well-known assertion
      const weaknessNames = double_damage_from.map((entry) => entry.name);
      expect(weaknessNames).to.include('ground');
    });
  });
});
